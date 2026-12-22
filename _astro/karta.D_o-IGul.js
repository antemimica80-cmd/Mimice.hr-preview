/**
 * Karta Mimica: crta podlogu (podloga.json) na platno, postavlja oznake, filtre i popis.
 * Sav tekst je u HTML-u (src/pages/[lang]/[karta]/vodic.astro), ovdje je samo ponašanje.
 *
 * Koordinate podloge: Web Mercator, razina 20, pomaknut za x0/y0. Pogled je točka u sredini
 * pozornice (cx, cy) i razina zumiranja z, gdje je jedan piksel zaslona 2^(20 - z) jedinica.
 */
(() => {
  'use strict';
  const RAZINA = 20;
  const NAJMANJE = 13.5;
  const NAJVISE = 20;
  const $ = (upit, od = document) => od.querySelector(upit);
  const $$ = (upit, od = document) => [...od.querySelectorAll(upit)];
  const ogranici = (v, od, do_) => Math.max(od, Math.min(v, do_));

  const pozornica = $('#pozornica');
  const platno = $('#platno');
  const olovka = platno.getContext('2d');
  const panel = $('#panel');
  const zrak = $('#zrak');
  const main = $('main');
  const x0 = 146744716;
  const y0 = 98216997;

  function uSvijet(sirina, duzina) {
    const k = 256 * 2 ** RAZINA;
    return [
      ((duzina + 180) / 360) * k - x0,
      ((1 - Math.asinh(Math.tan((sirina * Math.PI) / 180)) / Math.PI) / 2) * k - y0,
    ];
  }

  const oznake = $$('#oznake .oznaka').map((el) => {
    const [x, y] = uSvijet(+el.dataset.sirina, +el.dataset.duzina);
    return { el, x, y, id: el.dataset.id, kat: el.dataset.kat, daleko: 'daleko' in el.dataset, ime: $('.ime', el) };
  });
  const clanci = new Map($$('article', panel).map((a) => [a.id, a]));
  const granice = [uSvijet(43.4225, 16.782), uSvijet(43.395, 16.832)];

  let sirina = 0;
  let visina = 0;
  let cx = 0;
  let cy = 0;
  let z = 16;
  let filtar = '';
  let odabrano = '';
  let staze = null;
  let zakazano = false;

  const mobitel = () => getComputedStyle(panel).position === 'absolute';
  const mjerilo = () => 2 ** (z - RAZINA);
  /** Koliko pozornice odozdo pokriva list na mobitelu. */
  const pokriveno = () => (mobitel() ? Math.min(panel.offsetHeight, main.clientHeight * 0.75) : 0);

  // ---------- Podloga ----------

  /** Natpisi koji nisu mjesta s popisa: naselja, uvale i planina. */
  const NATPISI = [
    ['Mimice', 43.40665, 16.8108, 'naselje', 14, 17.2],
    ['Medići', 43.40475, 16.8024, 'naselje', 14, 18],
    ['Kutleša', 43.40425, 16.81345, 'naselje', 15.8, 18.5],
    ['Uvala Juto', 43.40405, 16.80722, 'more', 15.6, 20],
    ['Uvala Kutleša', 43.40285, 16.81335, 'more', 15.6, 20],
    ['Brački kanal', 43.4006, 16.8075, 'more', 13.5, 17],
    ['Omiška Dinara', 43.4128, 16.8075, 'planina', 13.5, 16.8],
    ['← Omiš 13 km', 43.40555, 16.7965, 'cesta', 14.6, 18],
    ['Makarska 24 km →', 43.40395, 16.8165, 'cesta', 14.6, 18],
  ].map(([tekst, sir, duz, vrsta, od, do_]) => {
    const [x, y] = uSvijet(sir, duz);
    return { tekst, x, y, vrsta, od, do_ };
  });
  // Vrsta ceste: boja, rub, širina na razini 17, najmanja širina, isprekidano.
  const CESTE = {
    t: { boja: '#7b8b57', sirina: 1.6, najmanje: 1.2, crtice: [6, 4] },
    p: { boja: '#b08a63', sirina: 1.8, najmanje: 1, crtice: [2.5, 2.5] },
    s: { boja: '#ffffff', rub: '#d8cbb2', sirina: 4, najmanje: 1.4 },
    u: { boja: '#ffffff', rub: '#cdbd9f', sirina: 7, najmanje: 2.4 },
    m: { boja: '#f6cf7c', rub: '#cf9b3c', sirina: 10, najmanje: 3.6 },
  };

  function putanja(tocke, u = new Path2D(), zatvori = false) {
    u.moveTo(tocke[0], tocke[1]);
    for (let i = 2; i < tocke.length; i += 2) u.lineTo(tocke[i], tocke[i + 1]);
    if (zatvori) u.closePath();
    return u;
  }

  function pripremi(podloga) {
    const plohe = (popis) => {
      const u = new Path2D();
      for (const ploha of popis) for (const prsten of ploha) putanja(prsten, u, true);
      return u;
    };
    const ceste = {};
    for (const [vrsta, , tocke] of podloga.ceste) putanja(tocke, (ceste[vrsta] ??= new Path2D()));
    staze = {
      kopno: plohe(podloga.kopno),
      suma: plohe(podloga.suma),
      plaza: plohe(podloga.plaza),
      groblje: plohe(podloga.groblje),
      zgrade: plohe(podloga.zgrade),
      ceste,
      ulice: spojiUlice(podloga.ceste),
    };
  }

  /** Imenovane ulice; najduži dio svake nosi natpis. */
  function spojiUlice(ceste) {
    const ulice = [];
    for (const [vrsta, ime, tocke] of ceste) {
      if (!ime || !'mu'.includes(vrsta)) continue;
      const duljine = [0];
      for (let i = 2; i < tocke.length; i += 2) {
        duljine.push(duljine.at(-1) + Math.hypot(tocke[i] - tocke[i - 2], tocke[i + 1] - tocke[i - 1]));
      }
      ulice.push({ ime, tocke, duljine, duljina: duljine.at(-1) });
    }
    return ulice.sort((a, b) => b.duljina - a.duljina);
  }

  function tockaNa({ tocke, duljine }, d) {
    let i = 1;
    while (i < duljine.length - 1 && duljine[i] < d) i++;
    const dio = (d - duljine[i - 1]) / (duljine[i] - duljine[i - 1] || 1);
    const j = i * 2;
    return [tocke[j - 2] + (tocke[j] - tocke[j - 2]) * dio, tocke[j - 1] + (tocke[j + 1] - tocke[j - 1]) * dio];
  }

  function natpis(tekst, x, y, boja, rub = '#fbf6ea') {
    olovka.strokeStyle = rub;
    olovka.lineWidth = 3.5;
    olovka.lineJoin = 'round';
    olovka.strokeText(tekst, x, y);
    olovka.fillStyle = boja;
    olovka.fillText(tekst, x, y);
  }

  function crtajUlice(k) {
    if (z < 15.8) return;
    olovka.font = `600 ${z >= 17.5 ? 12.5 : 11}px "Montserrat Variable", Arial, sans-serif`;
    const zauzeto = [];
    for (const ulica of staze.ulice) {
      const tekst = olovka.measureText(ulica.ime).width + 12;
      const duljina = ulica.duljina * k;
      const razmak = 420;
      for (let d = Math.min(duljina / 2, razmak / 2); d + tekst / 2 < duljina; d += razmak / 3) {
        if (d < tekst / 2) continue;
        const [x1, y1] = tockaNa(ulica, (d - tekst / 2) / k);
        const [x2, y2] = tockaNa(ulica, (d + tekst / 2) / k);
        const tetiva = Math.hypot(x2 - x1, y2 - y1) * k;
        const x = ((x1 + x2) / 2 - cx) * k + sirina / 2;
        const y = ((y1 + y2) / 2 - cy) * k + visina / 2;
        // Natpis stoji samo na gotovo ravnom dijelu, unutar zaslona i dalje od istog imena.
        if (tetiva < tekst * 0.97 || x < 0 || x > sirina || y < 0 || y > visina) continue;
        if (zauzeto.some((v) => Math.hypot(v.x - x, v.y - y) < (v.ime === ulica.ime ? razmak : 70))) continue;
        let kut = Math.atan2(y2 - y1, x2 - x1);
        if (Math.abs(kut) > Math.PI / 2) kut += Math.PI;
        olovka.save();
        olovka.translate(x, y);
        olovka.rotate(kut);
        natpis(ulica.ime, 0, 0.5, '#5d5341');
        olovka.restore();
        zauzeto.push({ x, y, ime: ulica.ime });
      }
    }
  }

  function crtajPodlogu() {
    const gustoca = platno.width / sirina;
    const k = mjerilo();
    olovka.setTransform(gustoca, 0, 0, gustoca, 0, 0);
    olovka.fillStyle = '#b9dde2';
    olovka.fillRect(0, 0, sirina, visina);
    if (!staze) return;
    const g = gustoca * k;
    olovka.setTransform(g, 0, 0, g, gustoca * (sirina / 2 - cx * k), gustoca * (visina / 2 - cy * k));
    olovka.lineJoin = 'round';
    olovka.lineCap = 'round';
    const ispuni = (u, boja, rub, debljina = 1) => {
      olovka.fillStyle = boja;
      olovka.fill(u);
      if (!rub) return;
      olovka.strokeStyle = rub;
      olovka.lineWidth = debljina / k;
      olovka.stroke(u);
    };
    ispuni(staze.kopno, '#f8f1e1', '#8dbcc4', 1.5);
    ispuni(staze.suma, '#dfe7c8');
    ispuni(staze.plaza, '#f5dd9f', '#dfbd6a');
    ispuni(staze.groblje, '#d8dfcb', '#b5bfa3');
    if (z >= 15) ispuni(staze.zgrade, '#e8d5bf', z >= 16.5 ? '#cdb497' : null, 0.8);
    const debljina = (v) => Math.max(v.najmanje, v.sirina * 2 ** (0.75 * (z - 17)));
    const potez = (u, boja, d, crtice = []) => {
      olovka.setLineDash(crtice.map((c) => c / k));
      olovka.strokeStyle = boja;
      olovka.lineWidth = d / k;
      olovka.stroke(u);
    };
    const vidljive = Object.entries(CESTE).filter(([v]) => staze.ceste[v] && (z >= 14.6 || v === 'm' || v === 't'));
    for (const [v, c] of vidljive) if (c.rub) potez(staze.ceste[v], c.rub, debljina(c) + 1.8);
    for (const [v, c] of vidljive) potez(staze.ceste[v], c.boja, debljina(c), c.crtice);
    olovka.setLineDash([]);

    olovka.setTransform(gustoca, 0, 0, gustoca, 0, 0);
    olovka.textAlign = 'center';
    olovka.textBaseline = 'middle';
    crtajUlice(k);
    for (const n of NATPISI) {
      if (z < n.od || z > n.do_) continue;
      const x = (n.x - cx) * k + sirina / 2;
      const y = (n.y - cy) * k + visina / 2;
      if (n.vrsta === 'more') {
        olovka.font = 'italic 600 19px "Cormorant Garamond Variable", Georgia, serif';
        natpis(n.tekst, x, y, '#22606f', '#cfe8eb');
      } else if (n.vrsta === 'cesta') {
        olovka.font = '700 12px "Montserrat Variable", Arial, sans-serif';
        natpis(n.tekst, x, y, '#855c12');
      } else {
        olovka.font = `700 ${n.tekst === 'Mimice' ? 27 : 20}px "Cormorant Garamond Variable", Georgia, serif`;
        natpis(n.tekst, x, y, n.vrsta === 'planina' ? '#55663a' : '#112f49');
      }
    }
  }

  // ---------- Oznake ----------

  function postaviOznake() {
    const k = mjerilo();
    const vidljive = oznake.filter((o) => !filtar || o.kat === filtar);
    const skupine = [];
    for (const o of oznake) o.el.hidden = true;
    // Odabrana oznaka uvijek ostaje samostalna, ostale se skupljaju kad bi se preklapale.
    for (const o of [...vidljive].sort((a, b) => (b.id === odabrano) - (a.id === odabrano))) {
      const x = (o.x - cx) * k + sirina / 2;
      const y = (o.y - cy) * k + visina / 2;
      const blizu = skupine.find((s) => s.clanovi[0].id !== odabrano && Math.hypot(s.x - x, s.y - y) < 38);
      if (blizu) blizu.clanovi.push(o);
      else skupine.push({ x, y, clanovi: [o] });
    }
    const zauzeto = skupine.map((s) => [s.x - 20, s.y - 46, s.x + 20, s.y]);
    const sudar = (a) => zauzeto.some((b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]);
    for (const { x, y, clanovi } of skupine) {
      const [o] = clanovi;
      const skupina = clanovi.length > 1;
      o.el.hidden = x < -30 || x > sirina + 30 || y < -10 || y > visina + 60;
      if (o.el.hidden) continue;
      o.el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      o.el.classList.toggle('skupina', skupina);
      o.el.classList.toggle('odabrana', o.id === odabrano);
      $('b', o.el).textContent = skupina ? clanovi.length : '';
      o.clanovi = clanovi;
      const imena = clanovi.map((c) => c.ime.textContent);
      o.el.setAttribute('aria-label', skupina ? $('#oznake').dataset.skupina + imena.join(', ') : imena[0]);
      o.ime.hidden = skupina;
      if (skupina) continue;
      o.sirinaImena ??= o.ime.offsetWidth;
      const pola = o.sirinaImena / 2;
      const okvir = [x - pola - 3, y + 1, x + pola + 3, y + 25];
      o.ime.hidden = o.id !== odabrano && (z < 15.5 || sudar(okvir));
      if (!o.ime.hidden) zauzeto.push(okvir);
    }
  }

  function crtaj() {
    if (zakazano) return;
    zakazano = true;
    requestAnimationFrame(() => {
      zakazano = false;
      if (!sirina || !visina) return;
      cx = ogranici(cx, granice[0][0], granice[1][0]);
      cy = ogranici(cy, granice[0][1], granice[1][1]);
      crtajPodlogu();
      postaviOznake();
      $('[data-radnja="blize"]').disabled = z >= NAJVISE;
      $('[data-radnja="dalje"]').disabled = z <= NAJMANJE;
    });
  }

  function zumiraj(razlika, x = sirina / 2, y = (visina - pokriveno()) / 2) {
    const prije = 1 / mjerilo();
    z = ogranici(z + razlika, NAJMANJE, NAJVISE);
    const poslije = 1 / mjerilo();
    cx += (x - sirina / 2) * (prije - poslije);
    cy += (y - visina / 2) * (prije - poslije);
    crtaj();
  }

  /** Prikazuje zadane oznake u vidljivom dijelu karte. */
  function obuhvati(popis, najvise = 18) {
    if (!popis.length) return;
    const xs = popis.map((o) => o.x);
    const ys = popis.map((o) => o.y);
    const [l, d, g, dn] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const dolje = pokriveno() + 45;
    const gore = 125;
    const desno = 45; // gumbi za zumiranje
    const omjer = Math.min((sirina - 110 - desno) / (d - l || 1), Math.max(visina - gore - dolje, 80) / (dn - g || 1));
    z = ogranici(RAZINA + Math.log2(omjer), NAJMANJE, najvise);
    cx = (l + d) / 2 + desno / 2 / mjerilo();
    cy = (g + dn) / 2 + (dolje - gore) / 2 / mjerilo();
    crtaj();
  }

  /** Bez filtra: središte Mimica. S filtrom: ta mjesta u središtu, a ako ih nema, i udaljena. */
  function pocetniPogled() {
    const popis = oznake.filter((o) => !filtar || o.kat === filtar);
    const blizu = popis.filter((o) => !o.daleko);
    obuhvati(filtar === 'staze' || !blizu.length ? popis : blizu);
  }

  // ---------- Panel ----------

  function otvoriPopis(otvoren) {
    main.classList.toggle('otvoren', otvoren);
    $('#rucka').setAttribute('aria-expanded', otvoren);
  }

  function zapamti(sidro) {
    history.replaceState(null, '', sidro ? `#${sidro}` : location.pathname + location.search);
  }

  function zatvoriMjesto() {
    if (!odabrano) return;
    clanci.get(odabrano).hidden = true;
    odabrano = '';
    main.classList.remove('mjesto');
    oznaciZrak();
    zapamti('');
    crtaj();
  }

  function odaberi(id) {
    // Mjesto koje nije na snimci iz zraka pokazuje karta.
    if (!zrak.hidden && !$(`[data-id="${id}"]`, zrak)) postaviPogled('karta');
    const prethodno = clanci.get(odabrano);
    if (prethodno) prethodno.hidden = true;
    odabrano = id;
    const clanak = clanci.get(id);
    clanak.hidden = false;
    main.classList.add('mjesto');
    panel.scrollTop = 0;
    zapamti(id);
    oznaciZrak();
    $('h2', clanak).focus({ preventScroll: true });
    const o = oznake.find((v) => v.id === id);
    if (!o) return crtaj();
    if (filtar && o.kat !== filtar) postaviFiltar('');
    z = Math.max(z, o.daleko ? 15.5 : 17);
    cx = o.x;
    cy = o.y + (pokriveno() / 2 - 20) / mjerilo();
    crtaj();
  }

  function oznaciZrak() {
    for (const el of $$('.oznaka', zrak)) {
      const da = el.dataset.id === odabrano;
      el.classList.toggle('odabrana', da);
      if (!da || zrak.hidden) continue;
      zrak.scrollLeft = el.offsetLeft - zrak.clientWidth / 2;
      zrak.scrollTop = el.offsetTop - (zrak.clientHeight - pokriveno()) / 2;
    }
  }

  function postaviFiltar(novi) {
    filtar = novi;
    for (const b of $$('[data-filtar]')) {
      const da = b.dataset.filtar === novi;
      b.setAttribute('aria-pressed', da);
      if (da) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    let broj = 0;
    for (const s of $$('#popis section')) {
      s.hidden = !!novi && s.dataset.kat !== novi;
      if (!s.hidden) broj += $$('li', s).length;
    }
    $('#rucka b').textContent = broj;
  }

  function filtriraj(novi) {
    zatvoriMjesto();
    postaviFiltar(novi);
    panel.scrollTop = 0;
    pocetniPogled();
  }

  function postaviPogled(koji) {
    const izZraka = koji === 'zrak';
    for (const b of $$('[data-pogled]')) b.setAttribute('aria-pressed', b.dataset.pogled === koji);
    $('#karta').hidden = izZraka;
    zrak.hidden = !izZraka;
    main.classList.toggle('iz-zraka', izZraka);
    if (izZraka) {
      if (mobitel()) otvoriPopis(false);
      if (odabrano && !$(`[data-id="${odabrano}"]`, zrak)) zatvoriMjesto();
      zrak.scrollLeft = (zrak.scrollWidth - zrak.clientWidth) * 0.42;
      oznaciZrak();
    } else {
      izmjeri();
      if (odabrano) odaberi(odabrano);
    }
  }

  // ---------- Događaji ----------

  const prsti = new Map();
  let povuceno = false;
  let pocetak = [0, 0];
  let razmakPrstiju = 0;

  pozornica.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    if (!prsti.size) {
      povuceno = false;
      pocetak = [e.clientX, e.clientY];
    }
    prsti.set(e.pointerId, [e.clientX, e.clientY]);
    razmakPrstiju = 0;
  });
  pozornica.addEventListener('pointermove', (e) => {
    const prije = prsti.get(e.pointerId);
    if (!prije) return;
    prsti.set(e.pointerId, [e.clientX, e.clientY]);
    if (!povuceno && Math.hypot(e.clientX - pocetak[0], e.clientY - pocetak[1]) < 5) return;
    if (!povuceno) {
      povuceno = true;
      pozornica.setPointerCapture(e.pointerId);
    }
    if (prsti.size === 2) {
      const [a, b] = [...prsti.values()];
      const razmak = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const okvir = pozornica.getBoundingClientRect();
      if (razmakPrstiju) {
        zumiraj(Math.log2(razmak / razmakPrstiju), (a[0] + b[0]) / 2 - okvir.left, (a[1] + b[1]) / 2 - okvir.top);
      }
      razmakPrstiju = razmak;
    }
    // S dva prsta svaki pomiče kartu za polovicu, pa prati njihovu sredinu.
    const dio = 1 / prsti.size / mjerilo();
    cx -= (e.clientX - prije[0]) * dio;
    cy -= (e.clientY - prije[1]) * dio;
    crtaj();
  });
  for (const vrsta of ['pointerup', 'pointercancel']) {
    addEventListener(vrsta, (e) => {
      prsti.delete(e.pointerId);
      razmakPrstiju = 0;
    });
  }
  // Klik nakon povlačenja nije odabir.
  pozornica.addEventListener('click', (e) => {
    if (povuceno && e.detail) {
      povuceno = false;
      e.stopPropagation();
    }
  }, true);
  pozornica.addEventListener('wheel', (e) => {
    e.preventDefault();
    const okvir = pozornica.getBoundingClientRect();
    const korak = e.deltaMode ? e.deltaY * 20 : e.deltaY;
    zumiraj(ogranici(-korak / 240, -0.8, 0.8), e.clientX - okvir.left, e.clientY - okvir.top);
  }, { passive: false });
  pozornica.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    const okvir = pozornica.getBoundingClientRect();
    zumiraj(1, e.clientX - okvir.left, e.clientY - okvir.top);
  });

  document.addEventListener('click', (e) => {
    const jezici = $('.jezici');
    if (!jezici.contains(e.target)) jezici.open = false;
    const veza = e.target.closest('#popis a');
    if (veza) {
      e.preventDefault();
      odaberi(veza.hash.slice(1));
      return;
    }
    const gumb = e.target.closest('button');
    if (!gumb) {
      if (pozornica.contains(e.target) || zrak.contains(e.target)) {
        zatvoriMjesto();
        otvoriPopis(false);
      }
      return;
    }
    if (gumb.id === 'rucka') return otvoriPopis(!main.classList.contains('otvoren'));
    if ('filtar' in gumb.dataset) return filtriraj(gumb.dataset.filtar);
    if (gumb.dataset.pogled) return postaviPogled(gumb.dataset.pogled);
    if (gumb.classList.contains('oznaka')) {
      const o = zrak.contains(gumb) ? null : oznake.find((v) => v.el === gumb);
      if (o && o.clanovi.length > 1) {
        // Skupina se otvara približavanjem; mjesta na istoj točki razdvaja najveće zumiranje.
        return obuhvati(o.clanovi, NAJVISE);
      }
      return odaberi(gumb.dataset.id);
    }
    switch (gumb.dataset.radnja) {
      case 'blize': return zumiraj(1);
      case 'dalje': return zumiraj(-1);
      case 'sve': return filtriraj('');
      case 'zatvori':
        zatvoriMjesto();
        return otvoriPopis(false);
      case 'popis': {
        const veza2 = $(`#popis a[href="#${odabrano}"]`);
        zatvoriMjesto();
        otvoriPopis(true);
        return veza2.focus();
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $('.jezici').open = false;
      zatvoriMjesto();
      return;
    }
    if (zrak.contains(e.target) || panel.contains(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    const smjer = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -90], ArrowDown: [0, 90] }[e.key];
    if (smjer) {
      cx += smjer[0] / mjerilo();
      cy += smjer[1] / mjerilo();
      crtaj();
      e.preventDefault();
    } else if (e.key === '+' || e.key === '=') zumiraj(1);
    else if (e.key === '-') zumiraj(-1);
  });

  function izmjeri() {
    sirina = pozornica.clientWidth;
    visina = pozornica.clientHeight;
    const gustoca = Math.min(devicePixelRatio || 1, 2.5);
    platno.width = Math.round(sirina * gustoca);
    platno.height = Math.round(visina * gustoca);
    crtaj();
  }
  let izmjereno = false;
  new ResizeObserver(() => {
    izmjeri();
    if (izmjereno || !sirina) return;
    izmjereno = true;
    if (!odabrano) pocetniPogled();
  }).observe(pozornica);

  /** #juto otvara mjesto, #hrana filtar, #iz-zraka snimku. */
  function izSidra() {
    const sidro = decodeURIComponent(location.hash.slice(1));
    if (clanci.has(sidro)) odaberi(sidro);
    else if (sidro === 'iz-zraka') postaviPogled('zrak');
    else if ($$('[data-filtar]').some((b) => sidro && b.dataset.filtar === sidro)) filtriraj(sidro);
  }
  main.classList.add('radi');
  izmjeri();
  pocetniPogled();
  izSidra();
  addEventListener('hashchange', izSidra);

  fetch($('#podloga').href)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((podloga) => {
      pripremi(podloga);
      crtaj();
    })
    .catch(() => {
      $('#poruka').textContent = $('#poruka').dataset.greska;
    });
  document.fonts?.ready.then(() => {
    for (const o of oznake) o.sirinaImena = undefined;
    crtaj();
  });
})();
