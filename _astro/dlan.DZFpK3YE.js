/**
 * Interaktivna karta "Mimice na dlanu": pogled iz zraka, zemljopisna karta, popis mjesta i Mala potraga.
 * Podaci i prijevodi: src/data/dlan/, stranica: src/views/DlanVodic.astro.
 */
(()=>{'use strict';
const {places,shapes,order,cats,clues,base,ui:u}=JSON.parse(document.getElementById('dlan-podaci').textContent)
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(name==='dice'?2.4:1.8)+'"><path d="'+shapes[name]+'"/></svg>'
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
$('#total').textContent=places.length
const byId=id=>places.find(p=>p.id===id)
const stage=$('#stage'),main=$('main'),panel=$('#panel'),pins=$('#pins'),art=$('#art'),tiles=$('#tiles')
let mode='art',category='all',current=null,scene='',photo=0,saved=[],prev=null,timer,game=null
try{saved=JSON.parse(localStorage.getItem('mimice-v1')||'[]').filter(id=>byId(id))}catch{}
function count(){ $('#count').hidden=!saved.length;$('#count').textContent=saved.length }
count()
function toast(message){$('#status').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('#status').textContent='',2500)}
function btn(action,body,cls='',label=''){return '<button data-do="'+action+'" class="'+cls+'" '+(label?'aria-label="'+label+'" title="'+label+'"':'')+'>'+body+'</button>'}
const closeBtn=btn('close',icon('close'),'circle',u.zatvori)
function filters(){
$('#filters').innerHTML=order.map(key=>[key,cats[key]]).map(([key,[title,color]])=>'<button style="--tone:'+color+'" aria-pressed="'+(key===category)+'" data-do="filter:'+key+'">'+icon(key)+title+'</button>').join('')
}
function available(p){return mode==='art'?Number.isFinite(p.x):!!p.coord}
function subset(){return places.filter(p=>(category==='all'||category===p.cat)&&available(p))}
function drawPins(){
pins.innerHTML=subset().map(p=>'<button class="pin '+(current===p?'selected ':'')+(game?.won.includes(p.id)?'done':'')+'" style="--tone:'+cats[p.cat][1]+'" data-do="place:'+p.id+'" aria-label="'+p.name+'"><span class="bubble">'+icon(game?.won.includes(p.id)?'check':p.sym||p.cat)+'</span><span class="caption">'+p.name+'</span></button>').join('')
}
let w,h,bw,bh,z=1,ox=0,oy=0,gz=16,gx=0,gy=0,geoFailed=false
const mobile=()=>w<=760&&!(w>h&&h<490)
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
function measure(){w=stage.clientWidth;h=stage.clientHeight;bw=Math.max(w,h*2560/1706);bh=bw*1706/2560;art.style.width=bw+'px';art.style.height=bh+'px'}
function project(coord,level=gz){const k=256*2**level;return [(coord[1]+180)*k/360,(1-Math.asinh(Math.tan(coord[0]*Math.PI/180))/Math.PI)*k/2]}
function reset(){
measure();z=1;ox=w/2-bw*(mobile()?.435:.5);oy=(h-bh)*.43
if(mode==='geo'){
const group=subset();gz=18
let l,r,t,b
do{
let coords=group.map(p=>project(p.coord)),xs=coords.map(a=>a[0]),ys=coords.map(a=>a[1])
l=Math.min(...xs);r=Math.max(...xs);t=Math.min(...ys);b=Math.max(...ys)
if((r-l<=w-115&&b-t<=h-235)||gz<=13)break
gz--
}while(true)
gx=(l+r)/2-w/2;gy=(t+b)/2-h/2-24
}
if(current&&available(current)){focusPlace(current);return}
if(category!=='all'&&mode==='art'){const xs=subset().map(p=>p.x);ox=w/2-(Math.min(...xs)+Math.max(...xs))*bw/2}
paint()
}
function mapUrl(p){return p?.coord?'https://www.openstreetmap.org/?mlat='+p.coord[0]+'&mlon='+p.coord[1]+'#map=17/'+p.coord.join('/'):'https://www.openstreetmap.org/#map=16/43.4052/16.8075'}
function paintTiles(){
const needed=new Set()
for(let x=Math.floor(gx/256);x<=Math.floor((gx+w)/256);x++){
for(let y=Math.floor(gy/256);y<=Math.floor((gy+h)/256);y++){
let key='t'+gz+'-'+x+'-'+y
needed.add(key)
let img=document.getElementById(key)
if(!img){img=new Image();img.alt='';img.id=key;img.draggable=false
img.onerror=()=>{img.hidden=true;if(img.isConnected&&mode==='geo'){geoFailed=true;showNotice()}}
img.referrerPolicy='strict-origin-when-cross-origin';img.src='https://tile.openstreetmap.org/'+gz+'/'+x+'/'+y+'.png';tiles.append(img)}
img.style.left=Math.round(x*256-gx)+'px';img.style.top=Math.round(y*256-gy)+'px'
}}
for(let img of Array.from(tiles.children))if(!needed.has(img.id))img.remove()
}
function showNotice(){const n=$('#notice');n.hidden=mode!=='geo'||!geoFailed;if(!n.hidden)n.innerHTML=u.podlogaNijeUcitana+'<a href="'+mapUrl(current)+'" target="_blank" rel="noopener">'+u.otvoriOsm+'</a>'}
function paint(){
if(mode==='art'){
const extra=0
ox=clamp(ox,w-bw*z-extra,extra);oy=clamp(oy,h-bh*z-(mobile()&&main.classList.contains('open')?panel.offsetHeight:0),0)
art.style.transform='translate('+ox+'px,'+oy+'px) scale('+z+')'
}else{
const [midX,midY]=project([43.405,16.807]);let limit=256*2**gz/360*.03
gx=clamp(gx,midX-w/2-limit,midX-w/2+limit);gy=clamp(gy,midY-h/2-limit,midY-h/2+limit);paintTiles()
}
if(mode==='geo')groupPins()
const used=[]
for(const e of pins.children){
if(e.hidden)continue
const p=byId(e.dataset.do.split(':')[1]);let [x,y]=mode==='art'?[ox+p.x*bw*z,oy+p.y*bh*z]:project(p.coord).map((v,i)=>v-(i?gy:gx))
e.style.left=x+'px';e.style.top=y+'px'
const label=e.lastElementChild
const size=label.offsetWidth
const shift=mode==='art'?(p.id==='selo'?33:p.id==='roko'?-32:0):0
label.style.transform='translateX('+(x>0&&x<w?clamp(x+shift,6+size/2,w-size/2-6)-x:0)+'px)'
label.style.visibility='visible'
e.style.visibility=mode==='art'&&(x<15||x>w-15||y<10||y>h+55)?'hidden':'visible'
if(e.style.visibility==='hidden'||e.dataset.group)label.style.visibility='hidden'
if(mode==='geo'&&p!==current&&(gz<=15||used.some(a=>Math.abs(a[0]-x)<(a[2]+size)/2+5&&Math.abs(a[1]-y)<28)))label.style.visibility='hidden'
used.push([x,y,size])
}
$('[data-do="out"]').disabled=mode==='art'?z<=1:gz<=13
$('[data-do="in"]').disabled=mode==='art'?z>=3.6:gz>=19
}
function focusPlace(p){
const shouldFlip=!mobile()&&mode==='art'&&p.x<.4
if(!game)panel.classList.toggle('flip',shouldFlip)
const rect=panel.getBoundingClientRect()
let tx=mobile()?w/2:shouldFlip?rect.left/2:(w+rect.right)/2,ty=mobile()?(h-rect.height)/2+18:h*.51
if(mode==='art'){
if(!mobile()&&w<1020&&p.x>=.4&&p.x<.6)z=Math.max(z,1.4)
if(mobile()){z=Math.max(z,1.18);oy=ty-p.y*bh*z}
else{const xpos=ox+p.x*bw*z;if(xpos<rect.right+80||xpos>w-90||z>1)ox=tx-p.x*bw*z;if(z>1)oy=ty-p.y*bh*z}
if(mobile())ox=tx-p.x*bw*z
}else{gz=Math.max(gz,17);const pt=project(p.coord);gx=pt[0]-tx;gy=pt[1]-ty}
paint()
}
function zoom(dir,x=w/2,y=h/2){
if(mode==='art'){let next=clamp(z*dir,1,3.6);ox=x-(x-ox)*next/z;oy=y-(y-oy)*next/z;z=next}
else{let next=clamp(gz+(dir>1?1:-1),13,19);gx=(gx+x)*2**(next-gz)-x;gy=(gy+y)*2**(next-gz)-y;gz=next}
paint()
}
function setMode(next){
if(game)game=null
const p=current
const same=mode==='art'&&next!=='geo'
const wasGame=scene==='game'
hidePanel();mode=next==='geo'?'geo':'art'
main.classList.toggle('geo',mode==='geo');tiles.hidden=$('#mapcredit').hidden=mode!=='geo'
if(subset().length===0)category='all'
$$('.modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.do===next))
filters();drawPins();if(!same||wasGame||p||z===1)reset();else paint();showNotice()
if(p&&available(p))selectPlace(p)
else if(mode==='geo')toast(u.samoPoznate)
}
let pointers=new Map(),mov=false,start,dist=0,block=false
stage.onpointerdown=e=>{
if(e.button!==0)return
if(!pointers.size){start=[e.clientX,e.clientY];mov=false;block=false}
pointers.set(e.pointerId,[e.clientX,e.clientY]);dist=0
}
stage.onpointermove=e=>{
const a=pointers.get(e.pointerId);if(!a)return
const point=[e.clientX,e.clientY]
pointers.set(e.pointerId,point)
if(!mov&&Math.hypot(point[0]-start[0],point[1]-start[1])<4)return
mov=true;block=true
if(!stage.hasPointerCapture(e.pointerId))stage.setPointerCapture(e.pointerId)
if(pointers.size===2){
const [f,s]=Array.from(pointers.values()),d=Math.hypot(f[0]-s[0],f[1]-s[1])
if(!dist){dist=d;return}
if(mode==='geo'&&d/dist<1.35&&d/dist>.73)return
zoom(d/dist,(f[0]+s[0])/2,(f[1]+s[1])/2-stage.getBoundingClientRect().top);dist=d;return
}
if(mode==='art'){ox+=point[0]-a[0];oy+=point[1]-a[1]}else{gx-=point[0]-a[0];gy-=point[1]-a[1]}paint()
}
for(const ev of ['pointerup','pointercancel'])window.addEventListener(ev,e=>{pointers.delete(e.pointerId);if(!pointers.size)setTimeout(()=>{block=false},100)})
stage.onwheel=e=>{if(window!==window.top&&!e.ctrlKey)return;e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,e.clientX,e.clientY-stage.getBoundingClientRect().top) }
stage.ondblclick=e=>{if(!e.target.closest('button'))zoom(1.35,e.clientX,e.clientY-stage.getBoundingClientRect().top)}
function showPanel(html,type){panel.classList.remove('flip');scene=type;panel.innerHTML=html;panel.hidden=false;main.classList.add('open');panel.dataset.view=type;panel.scrollTop=0}
function hidePanel(){if(scene==='list')filters();current=null;scene='';game=null;panel.hidden=true;main.classList.remove('open','playing');$('#status').textContent='';drawPins();showNotice()}
function selectPlace(p){
if(game)return guess(p)
if(!available(p)&&(isPicture(p)||p.coord)){hidePanel();setMode(mode==='geo'?'art':'geo')}
if(category!=='all'&&category!==p.cat){category='all';filters()}
current=p;prev=p;photo=0;filters()
showCard(p);syncFavorite();changePhoto(0);drawPins();if(available(p))focusPlace(p);else paint();showNotice()
panel.querySelector('h2').focus({preventScroll:true})
}
function changePhoto(i){if(!current.pics.length)return;photo=i;$('.media img').src=current.pics[i];$$('.dots button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function syncFavorite(){let on=saved.includes(current.id);$('.save').classList.toggle('on',on);$('.save').setAttribute('aria-pressed',on);$('.save').title=on?u.ukloni:u.spremi;$('.save').setAttribute('aria-label',$('.save').title)}
function favorite(){
const id=current.id,exists=saved.includes(id);saved=exists?saved.filter(i=>i!==id):saved.concat(id)
count();syncFavorite();try{localStorage.setItem('mimice-v1',JSON.stringify(saved));toast(exists?u.uklonjeno:u.spremljenoOvdje)}catch{toast(u.samoDokJeOtvoreno)}
}
let returnTo=null
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/ł/g,'l').replace(/ß/g,'ss')
const isPicture=p=>Number.isFinite(p.x)
const tag=p=>isPicture(p)?p.coord?u.oznakaPanoramaKarta:u.oznakaPanorama:p.coord?u.oznakaKarta:u.oznakaVodic
function list(onlySaved=false,group=null,key='all',term='',scroll=0){
hidePanel();reset();returnTo=null
const items=group?group.map(byId):onlySaved?saved.map(byId):places
const title=onlySaved?u.spremljeno:group?u.uBlizini:u.svaMjesta
const choose=order.filter(k=>k==='all'||items.some(p=>p.cat===k))
if(!choose.includes(key))key='all'
const options=choose.map(k=>'<option value="'+k+'">'+(k==='all'?u.sveKategorije:cats[k][0])+' ('+items.filter(p=>k==='all'||p.cat===k).length+')</option>').join('')
const menu='<label class="search">'+icon('search')+'<input type="search" placeholder="'+u.traziPrimjer+'" aria-label="'+u.trazi+'"></label><select id="kind" aria-label="'+u.kategorija+'">'+options+'</select>'
showPanel('<div class="inside catalog"><div class="sticky"><div class="heading"><h2>'+title+'</h2>'+closeBtn+'</div>'+(items.length?menu:'')+'</div><div id="results"></div>'+(group||onlySaved?btn('list',u.pregledajSve,'primary secondary'):'')+'</div>',onlySaved?'saved':'list')
if(!items.length){$('#results').innerHTML='<p>'+u.praznoSpremljeno+'</p>';return}
const input=$('.search input'),sel=$('#kind')
input.value=term;sel.value=key
function results(){
if(!onlySaved&&!group)document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.do==='filter:'+sel.value))
const terms=fold(input.value).trim().split(/\s+/)
const matches=items.filter(p=>{
if(sel.value!=='all'&&p.cat!==sel.value)return false
const catalog=fold([p.name,cats[p.cat][0],p.area,p.facts.map(f=>f[1]).join(' '),p.tags].join(' '))
return terms.every(t=>catalog.includes(t))
})
const byCategory=choose.slice(1).map(k=>{
const subset=matches.filter(p=>p.cat===k)
if(!subset.length)return ''
return '<section style="--tone:'+cats[k][1]+'"><h3>'+icon(k)+cats[k][0]+' · '+subset.length+'</h3>'+subset.map(p=>btn('place:'+p.id,(p.pics.length?'<img loading="lazy" alt="" src="'+p.pics[0]+'">':'<span class="mini">'+icon(p.sym||p.cat)+'</span>')+'<span>'+p.name+'<small>'+p.area+'</small><small class="tag">'+tag(p)+'</small></span>'+icon(saved.includes(p.id)?'heart':'next'),'entry')).join('')+'</section>'
}).join('')
$('#results').innerHTML=byCategory||'<p>'+u.nemaRezultata+'</p>'+btn('clear',u.obrisiFiltre,'primary secondary')
panel.scrollTop=0
}
sel.onchange=input.oninput=results
panel.querySelector('.catalog').addEventListener('click',e=>{
const b=e.target.closest('[data-do]');if(!b)return
if(b.dataset.do==='clear'){sel.value='all';input.value='';results();input.focus()}
if(b.dataset.do.startsWith('place:'))returnTo=[onlySaved,group,sel.value,input.value,panel.scrollTop]
})
results();panel.scrollTop=scroll
}
function ext(url,title,ico,cls=''){
return '<a class="link '+cls+'" target="_blank" rel="noopener noreferrer" href="'+(url.startsWith('https:')?'':base)+url+'">'+icon(ico)+title+'</a>'
}
function showCard(p){
const media=p.pics.length?'<div class="media"><img src="'+p.pics[0]+'" alt="'+p.alt+'">'+(p.pics.length>1?'<div class="dots">'+p.pics.map((_,i)=>btn('pic:'+i,'','',u.fotografija+(i+1))).join('')+'</div>':'')+'</div>':''
const nav='<div class="cardnav">'+btn('back',icon('back')+(returnTo?u.natrag:u.svaMjesta),'back')+btn('favorite',icon('heart'),'circle save',u.spremi)+closeBtn+'</div>'
const geographic=p.coord?(mode==='art'?btn('geo',icon('map')+u.prikaziNaKarti,'primary secondary'):ext(mapUrl(p),u.otvoriOsm,'map','secondary')):''
const panorama=isPicture(p)&&mode==='geo'?btn('art',icon('camera')+u.pogledajPanoramu,'primary secondary'):''
const links=ext(p.url,p.link||u.procitajPricu,p.cat==='port'?'boat':p.cat==='food'||p.cat==='cafe'?'compass':'book')+(p.extra?ext(...p.extra,'next','secondary'):'')+geographic+panorama
const note=p.coord?'<div class="approx">'+u.oznakaOkvirna+'</div>':!isPicture(p)?'<div class="approx">'+u.bezOznake+'</div>':''
const related=p.related.split(' ').map(id=>byId(id)).map(a=>btn('place:'+a.id,icon(a.sym||a.cat)+a.name+icon('next'),'related')).join('')
showPanel(nav+media+'<div class="inside details"><div class="eyebrow">'+icon(p.sym||p.cat)+cats[p.cat][0]+'</div><h2 tabindex="-1">'+p.name+'</h2><div class="location">'+p.area+'</div><div class="facts">'+p.facts.map(f=>'<span>'+icon(f[0])+f[1]+'</span>').join('')+'</div><p>'+p.info+'</p><p>'+p.note+'</p>'+links+note+'<h3>'+u.istraziDalje+'</h3>'+related+'</div>','place')
}
function groupPins(){
const groups=[]
for(let el of pins.children){
const p=byId(el.dataset.do.split(':')[1])
const [x,y]=project(p.coord)
let g=groups.find(v=>Math.hypot(v.x-x,v.y-y)<53)
if(!g){g={x,y,members:[]};groups.push(g)}
g.members.push({el,p})
}
for(const g of groups){
const shown=g.members.find(m=>m.p===current)||g.members[0]
for(const {el,p} of g.members){
el.hidden=el!==shown.el
if(el.hidden)continue
const group=g.members.length>1&&current!==p?g.members.map(m=>m.p.id).join(','):''
if(el.dataset.group===group)continue
el.dataset.group=group
el.classList.toggle('cluster',!!group)
el.firstElementChild.innerHTML=group?'<b>'+g.members.length+'</b>':icon(p.sym||p.cat)
el.setAttribute('aria-label',group?u.otvoriSkupinu+g.members.map(m=>m.p.name).join(', '):p.name)
}
}
}
function play(){
returnTo=null
category='all';hidePanel();setMode('art');game={step:0,won:[]};main.classList.add('playing');gameCard();gameFrame()
}
function gameFrame(){
z=1;ox=w/2-bw*(mobile()?.435:.5);oy=(h-bh)*.43
if(mobile())oy=Math.min(0,(h-panel.offsetHeight)/2-bh*.45-6)
paint()
}
function gameCard(){
let n=game.step,done=n===clues.length,found=game.won.length>n
const head='<div class="inside"><div class="heading"><h2>'+(done?u.bravo:u.potraga)+'</h2>'+closeBtn+'</div><div class="trail">'+clues.map((_,i)=>'<span class="'+(i<game.won.length?'ok':i===n?'active':'')+'"></span>').join('')+'</div>'
const content=done?'<p>'+u.pobjeda+'</p>'+btn('game',u.opet,'primary')+btn('close',u.naPanoramu,'primary secondary'):'<div class="eyebrow">'+(found?u.pogodak+byId(clues[n][0]).name:u.trag+(n+1)+u.od+clues.length)+'</div><p>'+clues[n][1]+'</p>'+(found?btn('next',n===clues.length-1?u.zavrsi:u.sljedeci,'primary'):'<div id="feedback" role="status">'+u.pomakni+'</div>'+btn('hint',u.pomoc,'hint'))
showPanel(head+content+'</div>','game')
panel.classList.toggle('flip',!mobile()&&!done&&byId(clues[n][0]).x<.5)
drawPins();paint()
}
function guess(p){
if(game.step!==game.won.length||game.step>=clues.length)return
const clue=clues[game.step]
if(p.id!==clue[0]){$('#feedback').textContent=p.name+u.blizu;return}
game.won.push(p.id);gameCard()
}
function close(){returnTo=null;hidePanel();reset()}
function filter(key){
returnTo=null;hidePanel()
if(key!=='all'){
category='all';filters();drawPins();list(false,null,key);return
}
category=key;filters();drawPins();reset()
const c=$('[data-do="filter:'+key+'"]')
if(c)c.scrollIntoView({block:"nearest",inline:"nearest"})
}
document.addEventListener('click',e=>{
if(block&&stage.contains(e.target)&&e.detail)return
const b=e.target.closest('[data-do]')
if(!b){if(stage.contains(e.target)&&scene&&!game)close();return}
const [action,key]=b.dataset.do.split(':')
switch(action){
case 'full':$('#viewer').showModal();break
case 'exit':$('#viewer').close();break
case 'place':if(b.dataset.group)list(false,b.dataset.group.split(','));else{if(stage.contains(b))returnTo=null;selectPlace(byId(key))}break
case 'back':if(returnTo)list(...returnTo);else list();break
case 'filter':filter(key);break
case 'art':case 'geo':setMode(action);break
case 'in':zoom(1.3);break
case 'out':zoom(1/1.3);break
case 'center':close();break
case 'close':close();break
case 'pic':changePhoto(+key);break
case 'favorite':favorite();break
case 'saved':list(true);break
case 'list':list(false);break
case 'random':{
returnTo=null;let pool=places.filter(p=>(category==='all'||p.cat===category)&&p!==prev)
if(!pool.length)pool=subset()
selectPlace(pool[Math.floor(Math.random()*pool.length)]);break}
case 'game':play();break
case 'hint':{
const target=byId(clues[game.step][0]);$('#feedback').textContent=clues[game.step][2]
if(mobile()){gameFrame();ox=w/2-target.x*bw*z;oy=(h-panel.offsetHeight)/2-target.y*bh*z;paint()}else gameFrame()
break}
case 'next':game.step++;gameCard();gameFrame();break
}
})
document.addEventListener('keydown',e=>{
if($('#viewer').open)return
if(e.key==='Escape'){close();return}
if(e.target.matches('input,select'))return
if(e.key==='+'||e.key==='=')zoom(1.3)
if(e.key==='-')zoom(1/1.3)
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
const dir=e.key==='ArrowLeft'?1:-1
if(scene==='place'&&current.pics.length>1)changePhoto((photo-dir+current.pics.length)%current.pics.length)
else{if(mode==='geo')gx-=dir*90;else ox+=dir*90;paint()}
}
})
pins.addEventListener('focusin',e=>{if(!e.target.dataset.group&&e.target.matches(':focus-visible')&&e.target.classList.contains('pin'))focusPlace(byId(e.target.dataset.do.split(':')[1]))})
window.addEventListener('resize',()=>{reset();if(game)gameFrame()})
filters();drawPins();reset()
function openSection(){
const hash=location.hash.slice(1)
const section={kafici:'cafe',restorani:'food',usluge:'mail',plaze:'beach',bastina:'church',izleti:'hill',prijevoz:'bus',naselja:'home',porat:'port'}
if($('#viewer').open)$('#viewer').close()
if(hash==='karta'||hash==='fotografija'||['crtez','cijeli-crtez','prvi-crtez','punta'].includes(hash)){
close();setMode(hash==='karta'?'geo':'art')
}else if(Object.hasOwn(section,hash))filter(section[hash])
else if(hash==='igra')play();else if(hash==='mjesta')list()
else if(byId(hash)){close();selectPlace(byId(hash))}
}
openSection()
window.addEventListener('hashchange',openSection)
if(window===window.top)document.body.classList.add('standalone')
})();