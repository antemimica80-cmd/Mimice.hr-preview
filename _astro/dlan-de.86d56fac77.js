(()=>{'use strict';
const {places,shapes,order,cats,clues,base}={"places":[{"id":"medici","name":"Strand in Medići","cat":"beach","sym":"wave","coord":[43.404404,16.799464],"pics":[],"alt":"Panoramski pogled na obalu","info":"Ein Handtuch reicht. Plan B? Auf die trockene Seite drehen.","facts":[["wave","Kies"]],"url":"ueber-mimice/","note":"Die Markierung zeigt den Strandbereich. Erkundige dich vor Ort nach Zugang und Weg nach Mimice.","area":"Medići","related":"naselje busm juto","extra":["https://vrtlac.izor.hr/kakvoca/","Badewasserqualität"],"link":"Geschichte lesen","tags":""},{"id":"juto","name":"Strand Juto","cat":"beach","x":0.1125,"y":0.567409144196952,"coord":[43.40484,16.80703],"pics":["/Mimice.hr-preview/img/_opt/foto__juto-kroz-masline-64946827-640","/Mimice.hr-preview/img/_opt/foto__jutro-plaza-f4b5ef39-640","/Mimice.hr-preview/img/_opt/foto__juto-luka-dan-cd08fdfd-640"],"alt":"Strand Juto · Mimice","info":"Wenn jemand „nur noch einmal ins Wasser“ sagt, lass die Handtücher ruhig liegen.","facts":[["shower","Dusche"],["wave","Kies"]],"url":"straende/juto/","area":"Westlich vom Hafen","related":"port kontra kutlesa","note":"Links von den Booten fand am 15. Juli 2025 das Fischerfest statt. Den nächsten Termin erfährst du vor Ort.","extra":["https://vrtlac.izor.hr/kakvoca/","Badewasserqualität"],"link":"Geschichte lesen","tags":""},{"id":"port","name":"Hafen","cat":"port","x":0.301171875,"y":0.5832356389214537,"pics":["/Mimice.hr-preview/img/_opt/foto__juto-luka-dan-cd08fdfd-640","/Mimice.hr-preview/img/_opt/foto__mreze-na-molu-366e8348-640","/Mimice.hr-preview/img/_opt/foto__jelen-ispred-plaze-247c12f3-640","/Mimice.hr-preview/img/_opt/foto__zalazak-nad-molom-6dff548c-640"],"alt":"Hafen · Mimice","info":"Du willst kurz nach dem Meer sehen und erfährst zuerst, wer kam, wer ging und wann der Fisch kommt.","facts":[["boat","Bootstour mit der Jelen"]],"url":"aktivitaeten/#brod","link":"Geschichte lesen","area":"Zwischen den Stränden","related":"jelen mol emi","note":"Über den Netzen am Kai siehst du den Glockenturm und das alte Dorf. Gegenüber liegt Brač.","extra":["https://jelenmimice.com/","Website der Jelen"],"tags":""},{"id":"kutlesa","name":"Strand Kutleša","cat":"beach","x":0.758984375,"y":0.5908558030480656,"coord":[43.4036,16.81275],"pics":["/Mimice.hr-preview/img/_opt/foto__stijene-tirkiz-6268369c-640","/Mimice.hr-preview/img/_opt/foto__kutlesa-sunce-stijene-857e3cc5-640","/Mimice.hr-preview/img/_opt/foto__kutlesa-ruzicasti-oblak-3865abb0-640"],"alt":"Strand Kutleša · Mimice","info":"Kaum hast du den schönsten Felsen fürs Foto gefunden, ändert sich das Licht. Also noch mal von vorn.","facts":[["shower","Dusche"],["wave","Kies"]],"url":"straende/kutlesa/","area":"Östlich vom Hafen","related":"white tam val","note":"Früher floss Wein durch ein 270 m langes Rohr zum Schiff. War das Fass voll, meldete sich die Crew per Feldtelefon. Knjiga općena, S. 151.","extra":["https://vrtlac.izor.hr/kakvoca/","Badewasserqualität"],"link":"Geschichte lesen","tags":""},{"id":"selo","name":"Altes Dorf","cat":"church","sym":"home","x":0.572265625,"y":0.32590855803048063,"pics":["/Mimice.hr-preview/img/_opt/foto__staro-selo-skale-a96dffc0-640","/Mimice.hr-preview/img/_opt/foto__selo-zelena-vrata-e332e226-640"],"alt":"Altes Dorf · Mimice","info":"Schau zu den Steinhäusern hinauf. Niemand merkt, dass du Luft holst.","facts":[["home","Steingassen"]],"url":"altes-dorf/","area":"Oberhalb der Küstenstraße","related":"roko galerija carevi","note":"Achte auf Steinplatten und rote Dachziegel. Bleib in den öffentlichen Gassen. Auch offene Höfe sind privat.","link":"Geschichte lesen","tags":""},{"id":"roko","name":"Kirche des hl. Rochus","cat":"church","x":0.48046875,"y":0.35756154747948415,"coord":[43.40529,16.81049],"pics":["/Mimice.hr-preview/img/_opt/foto__mimice-zvonik-kanal-38856423-640","/Mimice.hr-preview/img/_opt/foto__crkva-vrata-f266993a-640"],"alt":"Kirche des hl. Rochus · Mimice","info":"Elf Dichter liehen sich 2013 den Glockenturm für den Titel ihres Gedichtbands aus.","facts":[["church","Fest am 16. August"]],"url":"kirche-hl-rochus/","area":"Am Friedhof","related":"kipovi groblje galerija","note":"Über dem Eingang steht 1912. Gesegnet wurde die Kirche 1914.","link":"Geschichte lesen","tags":""},{"id":"kosmatica","name":"Start von Weg 611","cat":"hill","coord":[43.407483,16.809625],"pics":["/Mimice.hr-preview/img/_opt/foto__staza-pogled-a8d00e03-640"],"alt":"Ausblick vom Weg 611","info":"Vom Hafen schaust du hinauf. Von hier rätselst du, welches Boot dir gehört.","facts":[["hill","Weg 611"],["compass","Gipfel 612 m"]],"link":"PD Imber · Start von Weg 611","url":"https://www.pdimber.com/611-mimice-kosmatica/","area":"Mimice · Omiška Dinara","related":"vrh kapelica studenac","note":"PD Imber nennt 2,15 km und 487 Höhenmeter. Wetter und Wegzustand prüfen, Wasser mitnehmen und Markierungen folgen. Foto vom Weg.","tags":"Kosmatica"},{"id":"posta","name":"Postamt 21318 Mimice","cat":"mail","coord":[43.40617,16.80803],"pics":[],"info":"Eine Nachricht ist sofort da. Eine Postkarte hängt zehn Jahre am Kühlschrank.","facts":[["mail","Kroatische Post"]],"url":"https://www.posta.hr/pretrazivanje-postanskih-ureda?uredi=278","link":"Öffnungszeiten der Post","area":"Kralja Tomislava 49","related":"studenac puntari bus","note":"Der Laden hat dieselbe Adresse. Öffnungszeiten und Dienste findest du bei der kroatischen Post.","tags":"post"},{"id":"studenac","name":"Supermarkt Studenac","cat":"mail","area":"Kralja Tomislava 49","info":"Wasser holen, mit Brot und Melone zurückkommen. Noch mal los, diesmal fürs Wasser.","note":"Filiale T212 hat dieselbe Adresse wie die Post. Für Sonn- und Feiertage das Datum prüfen.","url":"https://www.studenac.hr/trgovine/252/t212-mimice","link":"Öffnungszeiten des Ladens","related":"posta puntari juto","pics":[],"facts":[["shop","Filiale T212"]],"sym":"shop","coord":[43.40617,16.80824],"tags":"shop market"},{"id":"naselje","name":"Medići","cat":"home","area":"Westlich von Mimice","info":"Treffpunkt Medići? Sag lieber dazu, ob am Strand oder an der Haltestelle.","note":"Dieser Punkt zeigt den Ort. Der Strand hat einen eigenen Eintrag. Erkundige dich vor Ort nach dem Küstenweg.","url":"ueber-mimice/","link":"Geschichte lesen","related":"medici busm mimice","pics":[],"facts":[],"coord":[43.404,16.80275],"tags":""},{"id":"mimice","name":"Mimice","cat":"home","area":"Riviera von Omiš","info":"Hafen, Küstenstraße, Glockenturm, Steinhäuser. Umgekehrt geht es leichter.","note":"Öffne das ganze Luftbild für den Überblick. Vom Hafen geht es steil bergauf.","url":"ueber-mimice/","link":"Geschichte lesen","related":"port selo naselje","pics":["/Mimice.hr-preview/img/_opt/foto__mimice-panorama-1e11dc82-640"],"facts":[],"alt":"Mimice · Mimice","tags":""},{"id":"jelen","name":"Ausflug mit der Jelen","cat":"port","area":"Mimice · Brač","info":"Am Strand siehst du Brač. Dreh dich an Bord der Jelen um und sieh Mimice vom Meer aus.","note":"Einstieg, Termine und Buchung mit der Crew klären. Fahrten sind wetterabhängig.","url":"https://jelenmimice.com/","link":"Website der Jelen","related":"port mol kutlesa","pics":["/Mimice.hr-preview/img/_opt/foto__jelen-ispred-plaze-247c12f3-640"],"facts":[],"sym":"boat","alt":"Ausflug mit der Jelen · Mimice","extra":["aktivitaeten/#brod","Über die Fahrt"],"tags":""},{"id":"mol","name":"Mole in der Dämmerung","cat":"port","area":"Hafen von Mimice","info":"Bleib nach Sonnenuntergang. Die Lichter gehen zweimal an, erst am Ufer und dann im Wasser.","note":"Warte auf die blaue Stunde. Achte auf Leinen und lass der Crew Platz.","url":"sonnenuntergaenge/","link":"Geschichte lesen","related":"port juto jelen","pics":["/Mimice.hr-preview/img/_opt/foto__zalazak-nad-molom-6dff548c-640","/Mimice.hr-preview/img/_opt/foto__mreze-na-molu-366e8348-640"],"facts":[],"sym":"camera","alt":"Mole in der Dämmerung · Mimice","tags":""},{"id":"galerija","name":"Galerie Mimice","cat":"church","area":"Alte Schule","info":"Finde in der alten Schule zwei Bilder, auf denen der Glockenturm gleich aussieht.","note":"Auch Keramik und Skulpturen sind zu sehen. Prüfe die Ausstellungstermine.","url":"kunstkolonie/","link":"Geschichte lesen","related":"via kipovi selo","pics":[],"facts":[],"sym":"paint","tags":""},{"id":"via","name":"Via Artistica","cat":"church","area":"Alte Straße","info":"Stell die Skulpturen ins Freie und jede Wolke ändert das Licht.","note":"Seit 2019 mit Werken in Mimice, Medići und Lokva Rogoznica. Keine markierte Route auf dieser Karte.","url":"kunstkolonie/","link":"Geschichte lesen","related":"kipovi galerija naselje","pics":[],"facts":[],"sym":"paint","tags":""},{"id":"kipovi","name":"Skulpturen an der Kirche","cat":"church","area":"Rochuskirche","info":"Morgenlicht fällt durch den steinernen Christus von Pero Jakšić. Im Süden steht der weiße Engel.","note":"Das Kruzifix wurde 1997 aufgestellt, der hl. Rochus 2001. Orientiere dich an der Kirche.","url":"kunstkolonie/","link":"Geschichte lesen","related":"roko via galerija","pics":[],"facts":[],"sym":"paint","tags":""},{"id":"groblje","name":"Dorffriedhof","cat":"church","area":"Rochuskirche","info":"Eine Bitte von 1857 erzählt vom weiten Weg nach Lokva vor dem Bau der eigenen Kirche und des Friedhofs.","note":"Bitte leise sein und die Privatsphäre der Familien achten. Siehe Kirchenmarkierung.","url":"kirche-hl-rochus/","link":"Geschichte lesen","related":"roko selo","pics":[],"facts":[],"tags":""},{"id":"dom","name":"Genossenschaftshaus","cat":"church","area":"Dorfgeschichte","info":"Im Neubau von 1958–60 fanden Schule und Lehrerwohnung Platz.","note":"Knjiga općena, S. 130–131, berichtet auch von Wasserleitung und Dorfstraße.","url":"ueber-mimice/","link":"Geschichte lesen","related":"glavica galerija kutlesa","pics":[],"facts":[],"sym":"book","tags":""},{"id":"glavica","name":"Glavica · Puntin bal","cat":"church","area":"Dorfchronik","info":"160 Karten, 400 Gäste. Für den ersten Ball 1968 lieh man so viele Tische aus, dass man daheim zwei Tage vom Schoß aß.","note":"Zwei Jahre später kamen rund 500 Menschen auf der Glavica zusammen. Knjiga općena, S. 137–141.","url":"ueber-mimice/","link":"Geschichte lesen","related":"dom selo via","pics":[],"facts":[],"sym":"book","tags":"Punta"},{"id":"vrh","name":"Gipfel Kosmatica","cat":"hill","area":"Omiška Dinara · 612 m","info":"Hier der Kanal von Brač, dort das Hinterland von Omiš. Jeder schaut in seine Richtung.","note":"Markiert ist der Gipfel. Start siehe Weg 611. Bedingungen bei PD Imber prüfen.","url":"https://www.pdimber.com/611-mimice-kosmatica/","link":"PD Imber · Gipfel Kosmatica","related":"kosmatica kapelica","pics":[],"facts":[],"coord":[43.416333,16.791361],"tags":""},{"id":"kapelica","name":"Marienkapelle · 604","cat":"hill","area":"Mimice – Svinišće","info":"Ein alter Feldweg führt zum Pass. Die Kapelle liegt unterhalb der Kreuzung.","note":"Weg 604 führt nach Svinišće weiter. Markierungen, Wetter und Wegbeschreibung prüfen.","url":"https://www.pdimber.com/604-mimice-kapelica-gospe-svinisce-donje-tafre/","link":"PD Imber · Marienkapelle · 604","related":"vrh kosmatica","pics":[],"facts":[],"tags":""},{"id":"bus","name":"Bus · Mimice","cat":"bus","area":"Mimice · D8","info":"Omiš oder Makarska? Entscheide dich vor dem Losgehen. Die Straße teilt den Ort.","note":"Haltestelle und Richtung beim Anbieter bestätigen lassen.","url":"https://omis.hr/o-gradu/prometne-linije/","link":"Buslinien · Omiš","related":"busm parking posta","pics":[],"facts":[],"tags":"bus"},{"id":"busm","name":"Bus · Medići","cat":"bus","area":"Medići · D8","info":"Beim Ticketkauf ausdrücklich Medići nennen. Mimice hat eine eigene Haltestelle.","note":"Einstiegsort und Verbindung beim Anbieter prüfen.","url":"https://omis.hr/o-gradu/prometne-linije/","link":"Buslinien · Omiš","related":"naselje medici bus","pics":[],"facts":[],"tags":""},{"id":"parking","name":"Parken in Mimice","cat":"bus","area":"Mit dem Auto","info":"Wo dein Auto gerade hineinpasst, kommt sonst niemand durch. Frag bei der Unterkunft nach einem Stellplatz.","note":"Schilder und Gebühren vor Ort prüfen. Rettungswege freihalten.","url":"anreise/","link":"Geschichte lesen","related":"bus juto kutlesa","pics":[],"facts":[],"sym":"park","tags":"parking"},{"id":"puntari","name":"Caffe bar pizzeria Puntari","cat":"cafe","area":"Kralja Tomislava 45","info":"Kaffee oder Pizza? Der Name löst das Problem. Laden und Post sind auf Nummer 49.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Caffe%20bar%20pizzeria%20Puntari%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"posta studenac bus","pics":[],"facts":[],"coord":[43.40623,16.80829],"tags":"pizza","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"kontra","name":"Caffe bar Kontra","cat":"cafe","area":"Juto","info":"Wenn jemand am Juto „nur kurz einen Kaffee“ sagt, kannst du noch mal schwimmen gehen.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Caffe%20bar%20Kontra%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"juto port pere","pics":[],"facts":[],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"pere","name":"Caffe bar Pere s mora","cat":"cafe","area":"Prilaz moru 34","info":"Nenne die Hausnummer. Prilaz moru heißt „Weg zum Meer“, und den nimmt hier jeder.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Caffe%20bar%20Pere%20s%20mora%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"port emi mol","pics":[],"facts":[],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"white","name":"White Beach Bar","cat":"cafe","area":"Strand Kutleša","info":"Treffpunkt Strandbar an der Kutleša? Frag nach, ob White oder Tam Tam.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=White%20Beach%20Bar%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"kutlesa tam val","pics":[],"facts":[],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"tam","name":"Cafe bar Tam Tam","cat":"cafe","area":"Strand Kutleša","info":"Sag zweimal „Tam Tam“ und schon klingt es nach der Strandkapelle.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Cafe%20bar%20Tam%20Tam%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"kutlesa white val","pics":[],"facts":[],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"emi","name":"Emi bar & restaurant","cat":"food","area":"Prilaz moru 54","info":"Merk dir die 54. „Ich warte am Meer“ ist in einem Küstenort wenig hilfreich.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Emi%20bar%20%26%20restaurant%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"port pere juto","pics":[],"facts":[],"coord":[43.40472,16.80894],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"carevi","name":"Carevi Dvori","cat":"food","area":"Kala 7 · Altes Dorf","info":"Beim Aufstieg durchs alte Dorf wird der Hunger größer als das Interesse an Geschichte. Such die Kala 7.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://www.google.com/maps/search/?api=1&query=Carevi%20Dvori%2C%20Mimice%2C%20Hrvatska","link":"Auf Google Maps suchen","related":"selo roko galerija","pics":[],"facts":[],"coord":[43.40595,16.81131],"tags":"","extra":["essen-und-trinken/","Dalmatinische Küche"]},{"id":"val","name":"Restoran Val","cat":"food","area":"Prilaz moru 9","info":"Frag nach einem Platz auf der Terrasse. Dann hast du die Wahl zwischen Teller und Brač.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://val-mimice.com/?lang=en","link":"Offizielle Website","related":"kutlesa white tam","pics":[],"facts":[],"coord":[43.40342,16.81052],"tags":"","extra":["https://www.google.com/maps/search/?api=1&query=Restoran%20Val%2C%20Mimice%2C%20Hrvatska","Auf Google Maps suchen"]},{"id":"galeb","name":"Konoba Galeb","cat":"food","area":"D8 36 · Mimice","info":"Eine Möwe am Kai sieht aus wie die andere. Dieser Galeb hat eine Hausnummer.","note":"Prüfe die Öffnungszeiten, besonders außerhalb der Saison.","url":"https://konoba-galeb.eatbu.hr/?lang=hr","link":"Offizielle Website","related":"bus parking selo","pics":[],"facts":[],"coord":null,"tags":"","extra":["https://www.google.com/maps/search/?api=1&query=Konoba%20Galeb%2C%20Mimice%2C%20Hrvatska","Auf Google Maps suchen"]}],"shapes":{"paint":"M13 10 20 3a1.6 1.6 0 0 1 2 2l-7 9-3 1-3-3z M10 13C3 12 6 20 2 20c10 3 11-4 11-4z","map":"M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2z M9 3v16m6-14v16","heart":"M20.8 4.9A5.6 5.6 0 0 0 12 6.4 5.6 5.6 0 0 0 3.2 4.9C-1.8 10 5.4 16.7 12 21 18.6 16.7 25.8 10 20.8 4.9Z","compass":"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM17 7l-3 7-7 3 3-7z M12 12h.1","list":"M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5","dice":"M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM7 7h.2M17 7h.2M12 12h.2M7 17h.2M17 17h.2","plus":"M4 12h16M12 4v16","minus":"M4 12h16","fit":"M8 4H4v4M16 4h4v4M4 16v4h4M16 20h4v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0","all":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","beach":"M2 9a10 10 0 0 1 19 6zM8 11c1-4 4-7 6-7s3 5 1 9M12 12l-3 9M3 21h18M14 4l.6-2","church":"M8 21V9l4-3 4 3v12M12 6V1m-2 2h4M8 12l-5 3v6h18v-6l-5-3m-6 9v-4a2 2 0 0 1 4 0v4m-2-11v2","port":"M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 8v13M7 11h10M3 14q9 14 18 0M3 18v-4h4m10 0h4v4","hill":"M2 20 10 4l5 10 3-5 5 11zM7 10l3 2 3-2","mail":"M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 7l10 7L22 7","home":"M2 11l10-8 10 8m-18-1v11h16V10M9 21v-7h6v7","wave":"M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0","close":"M6 6l12 12M18 6 6 18","check":"M4 12l5 5L20 6","search":"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6","shower":"M3 21V6Q3 0 9 4l2 2M8 10Q13 2 18 9l-7 5zm7 6 1 1m2-4 1 1m1 3 1 1m-8 1 1 1","book":"M12 6q-5-3-10-2v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15","camera":"M3 6h4l2-3h6l2 3h4v14H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0","boat":"M3 18q9 6 18 0M12 3v13M3 15l7-10v10zm11-8 6 8h-6z","food":"M4 3v5q0 3 3 3t3-3V3M7 3v18M19 21V3q-5 2-5 10h5","cafe":"M3 6h14v7a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 8h2a3 3 0 0 1 0 6h-2M2 22h18M6 1l1 2m4-2 1 2","shop":"M2 3h3l3 13h11l3-10H6M9 19a1.5 1.5 0 1 0 .1 0m9 0a1.5 1.5 0 1 0 .1 0","bus":"M5 18V6q0-3 7-3t7 3v12H5ZM5 12h14M8 15h1m6 0h1M7 18v3m10-3v3M5 6h14","next":"m8 5 7 7-7 7","back":"M20 12H4m7-7-7 7 7 7","park":"M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M10 17V7h3a3 3 0 1 1 0 6h-3"},"order":["all","cafe","food","mail","beach","port","church","hill","home","bus"],"cats":{"all":["Alle","#14354c"],"beach":["Strände","#00898d"],"church":["Kultur","#c55233"],"port":["Hafen","#265387"],"hill":["Ausflüge","#47773f"],"mail":["Service","#815915"],"cafe":["Cafés","#93482d"],"food":["Restaurants","#ad412f"],"bus":["Verkehr","#5c527e"],"home":["Dörfer","#20615d"]},"clues":[["port","Hier schlafen Boote an Leinen. Bis abends ist jeder Fang größer geworden. Wo bin ich?","Such den Anker."],["roko","Ich trage keine Uhr, aber das ganze Dorf hört mich die Zeit ansagen.","Such die Kirche oberhalb der Straße."],["kutlesa","Der Hafen liegt zwischen Juto und mir. Vom Meer aus siehst du mich rechts.","Such den rechten Schirm."],["juto","Auf dem Foto liegt der Hafen rechts von mir. Welcher Strand bin ich?","Such den linken Schirm."],["selo","Enge Gassen, viele Stufen. Hier oben sitzt es sich besonders gut.","Such die Häuser oberhalb der Kirche."]],"base":"/Mimice.hr-preview/de/"};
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
const closeBtn=btn('close',icon('close'),'circle','Schließen')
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
function showNotice(){const n=$('#notice');n.hidden=mode!=='geo'||!geoFailed;if(!n.hidden)n.innerHTML='Die Karte konnte nicht geladen werden. <a href="'+mapUrl(current)+'" target="_blank" rel="noopener">OpenStreetMap öffnen</a>'}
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
else if(mode==='geo')toast('Nur Orte mit bekannten Koordinaten sind markiert.')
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
function changePhoto(i){if(!current.pics.length)return;photo=i;$('.media img').src=current.pics[i]+'.webp';$$('.dots button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function syncFavorite(){let on=saved.includes(current.id);$('.save').classList.toggle('on',on);$('.save').setAttribute('aria-pressed',on);$('.save').title=on?'Von der Merkliste löschen':'Ort merken';$('.save').setAttribute('aria-label',$('.save').title)}
function favorite(){
const id=current.id,exists=saved.includes(id);saved=exists?saved.filter(i=>i!==id):saved.concat(id)
count();syncFavorite();try{localStorage.setItem('mimice-v1',JSON.stringify(saved));toast(exists?'Von der Merkliste entfernt':'Auf diesem Gerät gespeichert')}catch{toast('Nur bis zum Schließen der Karte gespeichert.')}
}
let returnTo=null
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/ł/g,'l').replace(/ß/g,'ss')
const isPicture=p=>Number.isFinite(p.x)
const tag=p=>isPicture(p)?p.coord?'Foto und Karte':'Foto':p.coord?'Karte':'Reiseführer'
function list(onlySaved=false,group=null,key='all',term='',scroll=0){
hidePanel();reset();returnTo=null
const items=group?group.map(byId):onlySaved?saved.map(byId):places
const title=onlySaved?'Gemerkt':group?'In der Nähe':'Alle Orte'
const choose=order.filter(k=>k==='all'||items.some(p=>p.cat===k))
if(!choose.includes(key))key='all'
const options=choose.map(k=>'<option value="'+k+'">'+(k==='all'?'Alle Kategorien':cats[k][0])+' ('+items.filter(p=>k==='all'||p.cat===k).length+')</option>').join('')
const menu='<label class="search">'+icon('search')+'<input type="search" placeholder="Ort, Straße, Dusche…" aria-label="Ort suchen"></label><select id="kind" aria-label="Kategorie">'+options+'</select>'
showPanel('<div class="inside catalog"><div class="sticky"><div class="heading"><h2>'+title+'</h2>'+closeBtn+'</div>'+(items.length?menu:'')+'</div><div id="results"></div>'+(group||onlySaved?btn('list','Alle Orte ansehen','primary secondary'):'')+'</div>',onlySaved?'saved':'list')
if(!items.length){$('#results').innerHTML='<p>Tippe auf das Herz bei einem Ort, um ihn hier zu speichern.</p>';return}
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
return '<section style="--tone:'+cats[k][1]+'"><h3>'+icon(k)+cats[k][0]+' · '+subset.length+'</h3>'+subset.map(p=>btn('place:'+p.id,(p.pics.length?'<img loading="lazy" alt="" src="'+p.pics[0]+'.webp">':'<span class="mini">'+icon(p.sym||p.cat)+'</span>')+'<span>'+p.name+'<small>'+p.area+'</small><small class="tag">'+tag(p)+'</small></span>'+icon(saved.includes(p.id)?'heart':'next'),'entry')).join('')+'</section>'
}).join('')
$('#results').innerHTML=byCategory||'<p>Keine Treffer. Such nach einem anderen Wort.</p>'+btn('clear','Filter löschen','primary secondary')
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
const media=p.pics.length?'<div class="media"><img src="'+p.pics[0]+'.webp" alt="'+p.alt+'">'+(p.pics.length>1?'<div class="dots">'+p.pics.map((v,i)=>btn('pic:'+i,'','','Foto '+(i+1))).join('')+'</div>':'')+'</div>':''
const nav='<div class="cardnav">'+btn('back',icon('back')+(returnTo?'Zurück':'Alle Orte'),'back')+btn('favorite',icon('heart'),'circle save','Ort merken')+closeBtn+'</div>'
const geographic=p.coord?(mode==='art'?btn('geo',icon('map')+'Auf Karte zeigen','primary secondary'):ext(mapUrl(p),'OpenStreetMap öffnen','map','secondary')):''
const panorama=isPicture(p)&&mode==='geo'?btn('art',icon('camera')+'Zum Luftbild','primary secondary'):''
const links=ext(p.url,p.link||'Geschichte lesen',p.cat==='port'?'boat':p.cat==='food'||p.cat==='cafe'?'compass':'book')+(p.extra?ext(...p.extra,'next','secondary'):'')+geographic+panorama
const note=p.coord?'<div class="approx">Die Markierung dient zur Orientierung. Der Zugang kann woanders liegen.</div>':!isPicture(p)?'<div class="approx">Im Reiseführer ohne Kartenmarkierung.</div>':''
const related=p.related.split(' ').map(id=>byId(id)).map(a=>btn('place:'+a.id,icon(a.sym||a.cat)+a.name+icon('next'),'related')).join('')
showPanel(nav+media+'<div class="inside details"><div class="eyebrow">'+icon(p.sym||p.cat)+cats[p.cat][0]+'</div><h2 tabindex="-1">'+p.name+'</h2><div class="location">'+p.area+'</div><div class="facts">'+p.facts.map(f=>'<span>'+icon(f[0])+f[1]+'</span>').join('')+'</div><p>'+p.info+'</p><p>'+p.note+'</p>'+links+note+'<h3>Weiter entdecken</h3>'+related+'</div>','place')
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
el.setAttribute('aria-label',group?'Gruppe öffnen · '+g.members.map(m=>m.p.name).join(', '):p.name)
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
const head='<div class="inside"><div class="heading"><h2>'+(done?'Gut gemacht!':'Suchspiel')+'</h2>'+closeBtn+'</div><div class="trail">'+clues.map((q,i)=>'<span class="'+(i<game.won.length?'ok':i===n?'active':'')+'"></span>').join('')+'</div>'
const content=done?'<p>Fünf Treffer! Vom Hafen bis ins alte Dorf, ganz ohne Schnaufen!</p>'+btn('game','Noch mal spielen','primary')+btn('close','Zurück zum Panorama','primary secondary'):'<div class="eyebrow">'+(found?'Treffer · '+byId(clues[n][0]).name:'Hinweis '+(n+1)+" von "+clues.length)+'</div><p>'+clues[n][1]+'</p>'+(found?btn('next',n===clues.length-1?'Spiel beenden':'Nächster Hinweis','primary'):'<div id="feedback" role="status">Verschiebe das Foto und wähle eine Markierung.</div>'+btn('hint','Tipp anzeigen','hint'))
showPanel(head+content+'</div>','game')
panel.classList.toggle('flip',!mobile()&&!done&&byId(clues[n][0]).x<.5)
drawPins();paint()
}
function guess(p){
if(game.step!==game.won.length||game.step>=clues.length)return
const clue=clues[game.step]
if(p.id!==clue[0]){$('#feedback').textContent=p.name+'? Fast! Versuch es noch mal.';return}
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