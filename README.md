# DSA5 am Spieltisch

Web-App, mit der eine Gruppe „Das Schwarze Auge 5“ online und unterwegs am Handy spielen kann:
Helden vollständig eintragen, Proben direkt aus dem Heldenbogen würfeln, gemeinsame Karte mit Figuren –
alles live für alle synchronisiert.

- Vanilla HTML, CSS und JavaScript (ES-Module), **kein Build-Schritt** – läuft direkt auf GitHub Pages.
- Backend: Supabase (Datenbank, Realtime, anonyme Anmeldung – keine E-Mail nötig).
- Ohne Server nutzbar: Modus „Ohne Raum spielen“ speichert den Helden nur auf dem Gerät.
- Als App auf dem Handy installierbar und offline startbar (PWA).

## Stand der Entwicklung

| Phase | Inhalt                                                                  | Status    |
| ----- | ----------------------------------------------------------------------- | --------- |
| 1     | Dateistruktur, Regel-Logik (`rules.js`), Würfel (`dice.js`), Testseite  | ✅ fertig |
| 2     | Heldenbogen lokal (noch ohne Server)                                    | ✅ fertig |
| 3     | Supabase: SQL, Räume, Rollen, Sync                                      | ✅ fertig |
| 4     | Gemeinsames Würfelprotokoll, Meister-Ansicht, Initiative                | ✅ fertig |
| 5     | Mobile-Feinschliff, PWA (installierbar, offline startbar)               | ✅ fertig |
| 6     | Karte mit Figuren (hochladen, Raster, Drag & Drop, live)                | ✅ fertig |
| 7     | Optolith-Import, Mehrfachauswahl und Werte-Panel auf der Karte          | ✅ fertig |
| 8     | Ohne Meister-PIN, LeP für Gegner, Proben und Werte auf der Karte        | ✅ fertig |
| 9     | Lebensbalken: Helden genau, Gegner in Vierteln                          | ✅ fertig |
| 10    | Spielbildschirm (Werte/Proben), eigene Figur, Karten-Tabs des Meisters  | ✅ fertig |
| 11    | Kampf und letzte Würfe im Spielbildschirm, Favoriten                    | ✅ fertig |
| 12    | Ping: Meister markiert Stellen auf der Karte                            | ✅ fertig |
| 13    | Inventar in eigenen Gruppen                                             | ✅ fertig |
| 14    | Gespeicherte Figuren des Meisters (Vorlagen)                            | ✅ fertig |
| 15    | Karten-Editor: Karten aus fertigen Objekten bauen oder erstellen lassen | ✅ fertig |
| 16    | Heldenauswahl: Spieler wählen nach jedem Beitreten ihren Helden         | ✅ fertig |
| 17    | Stift: Der Meister malt auf die Karte, alle sehen es live               | ✅ fertig |
| 18    | Spieler malen mit; Zoom bis in die Gassen, volle Auflösung, Schärfe     | ✅ fertig |
| 19    | Malen: Farbeimer, eigene Farben (Hex), Formen                           | ✅ fertig |
| 20    | Kampf: Spieler beenden ihren eigenen Zug                                | ✅ fertig |
| 21    | Malrecht, freie Strichstärke, winzige Figuren                           | ✅ fertig |
| 22    | Kartenauswahl einklappen, nur für mich malen, Tote kommen nicht dran    | ✅ fertig |
| 23    | Farbeimer wieder wie früher, Zeichnungen selbst ausblenden              | ✅ fertig |
| 24    | Aventurien-Karte (Ulisses-Kartenpaket), Ausschnitt für die Spieler      | ✅ fertig |
| 25    | Regionalkarten und politische Karte aus dem Kartenpaket                 | ✅ fertig |
| 26    | „i“-Beschreibungen, Belastung aus Rüstung, Aufschlüsselung der Proben   | ✅ fertig |
| 27    | Notizfenster: eigene Notizen in einem kleinen, verschiebbaren Fenster   | ✅ fertig |

## Einrichtung Schritt für Schritt

Einmalig durch eine Person (meist den Meister). Dauer: etwa 15 Minuten. Alles ist kostenlos.

### 1. Supabase-Projekt anlegen

1. Auf <https://supabase.com> kostenlos registrieren und anmelden.
2. **New project** wählen, einen Namen vergeben (z. B. `dsa5`), ein Datenbank-Passwort festlegen
   (wird für die App nicht gebraucht, aber gut aufheben) und als Region **Central EU (Frankfurt)** wählen.
3. Warten, bis das Projekt bereit ist (1–2 Minuten).

> Kostenlose Projekte werden nach etwa einer Woche ohne Nutzung pausiert. Dann im Dashboard beim
> Projekt auf **Restore** klicken – die Daten bleiben erhalten.

### 2. Anonyme Anmeldung einschalten

Die App meldet jedes Gerät anonym an – niemand braucht eine E-Mail-Adresse.

1. Im Dashboard links **Authentication** → **Sign In / Providers** öffnen.
2. **Allow anonymous sign-ins** einschalten und speichern.

### 3. Datenbank anlegen (SQL ausführen)

1. Links **SQL Editor** öffnen → **New query**.
2. Den kompletten Inhalt von [`supabase/schema.sql`](supabase/schema.sql) einfügen.
3. **Run** klicken. Erwartet: „Success. No rows returned“.

Das Skript legt die Tabellen `rooms` (inkl. laufendem Kampf, gezeigter Karte und letztem Ping), `room_members`,
`characters` (Held als `jsonb`), `rolls` (Würfelprotokoll), `maps` und `tokens` (Karten und Figuren),
`figure_templates` (gespeicherte Figuren des Meisters) und `map_drawings` (Linien des Stifts) an, dazu den
nicht öffentlichen Bildspeicher `karten` (Supabase Storage), die Zugriffsregeln (Row Level Security), die
Funktionen zum Erstellen/Beitreten und zur Heldenauswahl und die Realtime-Freigaben. Es darf jederzeit erneut
ausgeführt werden – **nach jedem Update der App bitte einmal erneut ausführen**, damit neue
Spalten und Regeln dazukommen (bestehende Daten bleiben erhalten).

### 4. Schlüssel eintragen

1. Im Dashboard oben auf **Connect** klicken (oder **Project Settings** → **API Keys** / **Data API**).
2. Die **Project URL** (z. B. `https://abcdefgh.supabase.co` – nur bis `.supabase.co`, ohne `/rest/v1/`;
   die App schneidet so einen Zusatz aber auch selbst ab) und den öffentlichen **anon**- bzw.
   **publishable**-Key kopieren.
3. In [`js/config.js`](js/config.js) eintragen:

   ```js
   export const SUPABASE_URL = 'https://abcdefgh.supabase.co';
   export const SUPABASE_ANON_KEY = 'eyJhbGciOi…'; // oder 'sb_publishable_…'
   ```

**Niemals** den `service_role`- bzw. `secret`-Key eintragen – der gehört nie in eine Website.
Der anon-Key darf öffentlich sein: Was jemand damit darf, regeln die Zugriffsregeln aus Schritt 3.

### 5. Lokal ausprobieren (optional)

ES-Module laden nicht über `file://`. Deshalb über einen einfachen Webserver öffnen:

```bash
# im Projektordner
python3 -m http.server 8000
```

Dann <http://localhost:8000/> öffnen.

Wer an den Dateien arbeitet: Wegen des Offline-Speichers erscheinen Änderungen erst nach zweimaligem
Neuladen – oder in den Entwicklertools unter **Application** → **Service Workers** „Update on reload“ anhaken.

### 6. Auf GitHub Pages veröffentlichen

1. Die Dateien in ein GitHub-Repository hochladen (inkl. der geänderten `js/config.js`).
2. Im Repository **Settings** → **Pages** öffnen.
3. Unter **Build and deployment** → **Source** „Deploy from a branch“ wählen, dann den Branch
   (z. B. `main`) und den Ordner **/ (root)** auswählen und **Save** klicken.
4. Nach ein bis zwei Minuten ist die App unter `https://<benutzername>.github.io/<repository>/` erreichbar.
   Die Adresse steht auch oben auf der Pages-Seite.

Die Datei `.nojekyll` sorgt dafür, dass GitHub die Dateien unverändert ausliefert.

### 7. Losspielen

1. Der Meister öffnet die App → **Neuen Raum erstellen** → Namen eingeben – fertig (kein Passwort nötig).
2. Unter **Gruppe** → **Einladung teilen** den Link (oder den 6-stelligen Raumcode) an die Gruppe schicken.
3. Spieler öffnen den Link → Namen eingeben → **Beitreten** → **Wähle deinen Helden**: einen Helden aus
   dem Raum antippen oder **Neuen Helden anlegen** (oder einen Helden von diesem Gerät, aus einer Sicherung
   oder aus **Optolith** übernehmen – siehe unten).

### 8. Als App auf dem Handy installieren (empfohlen)

Installiert startet die App ohne Adressleiste im Vollbild, hat ein eigenes Symbol und lässt sich
auch ohne Internet öffnen.

- **Android (Chrome, Edge):** App öffnen → Knopf **Menü** unten rechts →
  **App auf dem Startbildschirm installieren**. Alternativ im Browsermenü **App installieren**
  bzw. **Zum Startbildschirm hinzufügen** (so auch in anderen Android-Browsern).
- **iPhone/iPad (Safari):** App in Safari öffnen → **Teilen** (Quadrat mit Pfeil) →
  **Zum Home-Bildschirm** → **Hinzufügen**.
- **Computer (Chrome, Edge):** Installieren-Symbol rechts in der Adressleiste.

Die App muss dazu über `https://` laufen (GitHub Pages erfüllt das) – bzw. lokal über `http://localhost`.

## Räume, Rollen und Geräte

- **Meister** sieht unter **Gruppe** alle Helden live (LE, AsP, KaP, SchiP, Zustände), öffnet sie per
  **Öffnen** im Held-Tab und kann sie dort bearbeiten. Von einem weiteren Gerät tritt der Meister
  mit Raumcode + **Ich bin Meister** bei.
- **Spieler** sehen und bearbeiten nur ihren eigenen Helden – das erzwingt die Datenbank, nicht nur die App.
- **Heldenauswahl beim Beitreten:** Nach jedem **Beitreten** wählt ein Spieler im Tab **Held** seinen
  Helden. Die Liste zeigt alle Helden des Raums (nur Name, Spezies und Profession) und wem sie gerade
  gehören: **Dein Held** steht oben, dann **frei**e Helden, dann die der anderen („gehört Gerion“). Ein Tipp
  öffnet den Helden und wechselt zur Karte. Gehört er gerade jemand anderem, fragt die App vorher nach –
  der andere kann ihn danach nicht mehr bearbeiten; heißt der Besitzer so wie man selbst (man selbst auf
  einem anderen Gerät), geht es ohne Rückfrage. Darunter: **Neuen Helden anlegen** oder aus einer Datei
  laden. Jeder hat je Raum einen Helden – wer wechselt oder neu anlegt, gibt den bisherigen frei (er bleibt
  im Raum und kann später wieder gewählt werden). Später wechseln: **Menü** → **Anderen Helden wählen**.
  Nach dem Neuladen der App öffnet sich der gewählte Held direkt; der Meister wählt wie bisher auf dem
  Spielbildschirm.
- **Gleichzeitige Änderungen:** Zieht der Meister LE ab, während der Spieler Notizen tippt, bleibt
  beides erhalten. Ändern beide genau dasselbe Feld, gewinnt die letzte Eingabe auf dem Gerät, das
  später speichert.
- **Gerät gewechselt?** Jedes Gerät hat eine eigene anonyme Anmeldung. Auf dem neuen Gerät dem Raum
  beitreten und den eigenen Helden aus der Liste wählen – fertig. Der Meister kann ihn auch weiterhin unter
  **Gruppe** → **Gehört** zuweisen, oder: Held exportieren und auf dem neuen Gerät aus der Datei laden.
- **Kein Passwort:** Meister wird, wer den Raum erstellt oder beim Beitreten **Ich bin Meister**
  ankreuzt. Das ist bewusst einfach gehalten – wer den Raumcode kennt, gehört zur Gruppe. Den Code
  deshalb nur in der Gruppe teilen.
- **Würfelprotokoll:** Jeder Wurf landet mit Heldennamen und Uhrzeit im gemeinsamen Protokoll.
  Pro Wurf wählbar: **Öffentlich** (alle sehen ihn), **Nur Meister** (du und der Meister) oder
  **Verdeckt** (nur der Meister – du selbst siehst das Ergebnis nicht, z. B. für Sinnesschärfe).
  Der Meister bekommt verdeckte und Nur-Meister-Würfe zusätzlich als Meldung. Neue Würfe anderer
  zeigt eine Zahl am Protokoll-Tab. Nur der Meister kann das Protokoll für alle leeren.
- **Kampf & Initiative:** Der Meister startet unter **Gruppe** einen Kampf. Spieler würfeln ihre
  Initiative im Heldenbogen (Basiswerte → Initiative) oder im Tab **Würfeln** – sie erscheint
  automatisch in der Reihenfolge. Der Meister kann für Helden würfeln, Gegner hinzufügen
  (z. B. „Ork“, INI-Basis 10, Anzahl 3), mit **Weiter ▶** durchklicken (nach dem Letzten beginnt
  die nächste Kampfrunde) und unter „Werte anpassen“ Initiative ändern oder Einträge entfernen.
  Alle sehen die Reihenfolge live; wer dran ist, bekommt **„Du bist am Zug!“** und beendet seinen
  Zug selbst mit **Zug beenden ▶** (in der Kampfleiste auf der Karte oder unter **Gruppe**).
  **Tote kommen nicht dran:** Wer 0 LeP oder weniger hat (Held laut Heldenbogen, Gegner laut seiner
  Figur auf der Karte), steht durchgestrichen mit ✝ in der Reihenfolge und wird bei **Weiter**,
  **Zurück** und **Zug beenden** übersprungen. Wird er geheilt, ist er wieder dran. Gegner ohne
  eingetragene LeP gelten nie als tot; sind alle tot, geht es wie gewohnt reihum.
- **Meister-Übersicht:** Unter **Gruppe** stehen alle Helden mit LE, AsP, KaP, SchiP und
  Zuständen – live. LE lässt sich dort direkt mit −/+ ändern (z. B. Schaden abziehen).
- **Karte:** Im Tab **Karte** zeigt der Meister eine Karte mit Figuren (siehe „Karte“ unten).
  Spieler sehen nur die gezeigte Karte und bewegen nur die Figur ihres eigenen Helden.
- **Offline:** Jede Änderung wird zuerst auf dem Gerät gespeichert. Oben steht dann
  „offline – wird später übertragen“. Sobald wieder eine Verbindung besteht, wird mit dem Serverstand
  zusammengeführt und gespeichert. Würfe ohne Verbindung stehen mit „wird übertragen …“ im
  Protokoll und werden nachgereicht.
- **Offline starten:** Nach dem ersten Öffnen mit Internet startet die App auch ohne Verbindung –
  im Raum mit dem zuletzt auf diesem Gerät gespeicherten Stand des Helden. Der Bogen ist dann
  voll lesbar und bearbeitbar; alles wird abgeglichen, sobald das Handy wieder online ist.
  Ohne Verbindung beitreten oder einen neuen Raum erstellen geht natürlich nicht.

## Bedienung

- **Held:** Alle Bereiche lassen sich auf- und zuklappen (merkt sich das Gerät). Änderungen werden
  nach ca. 0,8 Sekunden gespeichert. Der Punkt am Knopf **Menü** (unten rechts) zeigt den Stand: grün
  gespeichert, gelb wird gespeichert, rot offline oder Fehler; ausgeschrieben steht er oben im Menü.
  Eine Kopfzeile gibt es nicht – der Platz gehört Karte und Bogen.
- **Proben:** Ein Tipp auf eine Eigenschaft, ein Talent, einen Zauber, AT/PA/FK, Ausweichen oder
  Initiative öffnet den Probendialog mit Erleichterung/Erschwernis. Unter **Zustände und Rüstung**
  steht jede Erschwernis als eigene Zeile – z. B. „Schmerz II −2 (I aus LE + I eingetragen)“ oder
  „Belastung I −1 (aus Rüstung, BE 2, Belastungsgewöhnung I)“ – und lässt sich einzeln ab- oder
  anschalten. Darunter der **Gesamtmodifikator** mit allen Teilen („−3 = Schmerz II −2, Belastung I −1,
  eigene ±0“). Das Ergebnis und das Protokoll zeigen dieselbe Aufschlüsselung, dazu jeden Würfel, den
  Zielwert und die Rest-FP.
- **Rüstung und Belastung:** Unter **Kampf → Rüstung** RS und BE eintragen (BE = Stufen Belastung) und
  bei Leder- oder Schuppenrüstung „zusätzlich −1 GS, −1 INI“ anhaken. Die Belastung zählt dann
  automatisch – so, wie es die offizielle Regel vorsieht: bei den 31 Talenten mit „Belastung: ja“
  (z. B. Klettern, Schwimmen, Verbergen; nicht bei Wissen, Gesellschaft, Zaubern oder
  Eigenschaftsproben), bei Angriff, Fernkampf, Parade und Ausweichen sowie bei der Initiative; die GS
  sinkt ebenfalls (siehe Basiswerte). **Belastungsgewöhnung I/II** bei den Sonderfertigkeiten
  eingetragen macht die Rüstung um eine bzw. zwei Stufen leichter. Weitere Belastung (z. B. schweres
  Gepäck) wie bisher unter **Zustände** eintragen – sie kommt zur Rüstung dazu.
- **Beschreibungen („i“):** Hinter dem kleinen **i** an Zaubern, Ritualen, Liturgien, Zaubertricks,
  Segnungen, Vor- und Nachteilen, Sonderfertigkeiten, Gegenständen, Waffen und der Rüstung steckt:
  - eine **Kurzfassung in eigenen Worten** (Zauber, Liturgien, Vor-/Nachteile und Sonderfertigkeiten
    aus dem Grundregelwerk; Ausrüstung mit Regelwirkung und gängige Waffen/Rüstungen aus der Rüstkammer),
  - ein **Link zum offiziellen Eintrag** im DSA5-Regel-Wiki von Ulisses (direkt – auch für Gegenstände,
    Waffen und Rüstungen ohne Kurzfassung; bei unbekannten Namen die Suche dort). Sprachen, Schriften
    und Berufsgeheimnisse zeigen den allgemeinen Eintrag („Sprache“, „Schrift“, „Berufsgeheimnisse“),
  - ein Feld **Eigene Beschreibung**, das mit dem Helden gespeichert wird (z. B. der Text aus dem
    eigenen Regelbuch oder eine Notiz wie „geliehen von Alrik“).
    Offizielle Texte darf die App nicht mitbringen – Ulisses erlaubt Fans nur Zusammenfassungen und Links.
- **Schicksalspunkt:** Im Ergebnis „Schicksalspunkt einsetzen“ tippen, Würfel auswählen, neu werfen.
- **Zauber & Liturgien:** Die Kosten (erste Zahl aus „Kosten“) werden nach der Probe von AsP bzw. KaP
  abgezogen – mit „Rückgängig“-Knopf.
- **Waffen:** Knöpfe für AT, PA (bzw. FK) und TP. Nach einer gelungenen Attacke gibt es direkt
  „Schaden würfeln“, bei kritischem Treffer verdoppelt.
- **Stift-Symbol:** öffnet die Bearbeitung eines Eintrags (Probeneigenschaften, Spezialisierung, Waffendaten …).
- **Neue Einträge nach einem Update** (z. B. ein Zauber aus einem neuen Buch): Das „i“ funktioniert
  sofort – mit Suchlink ins Regel-Wiki und eigenem Beschreibungsfeld. Eine Kurzfassung lässt sich
  später ergänzen: eine Zeile in `js/data/beschreibungen.js` (Art, Name, Pfad im Regel-Wiki, Text in
  eigenen Worten); Groß-/Kleinschreibung, Stufe („II“) und Klammern spielen beim Vergleich keine Rolle.
- **Leere Felder bei AW, INI und Kampfwerten** bedeuten „automatisch berechnen“; ein eingetragener Wert hat Vorrang.
- **Inventar in Gruppen:** Gegenstände stehen in aufklappbaren Gruppen – anfangs Am Körper, Rucksack,
  Wagen und Packtier, dazu beliebig eigene (**Gruppe hinzufügen**, z. B. „Gürteltasche“ oder „Truhe in
  Gareth“, bis zu 20). Jede Gruppe zeigt Anzahl und Gewicht in der Kopfzeile; **Gegenstand hinzufügen**
  legt ihn direkt in der Gruppe an, das Feld **Gruppe** am Gegenstand sortiert um. Unten in jeder Gruppe:
  Name ändern, mit ↑ ↓ verschieben, löschen – ihre Gegenstände kommen dann in die erste Gruppe
  („Rückgängig“ holt alles zurück). Zugeklappte Gruppen merkt sich das Gerät.
- **Würfeln:** freie Ausdrücke wie `2W6+3`, `1W20`, `3W20` sowie Schnellzugriff auf Eigenschaften und Waffen.
- **Protokoll:** alle Würfe mit Heldennamen und Uhrzeit, zum Aufklappen mit allen Einzelwürfeln.
  Im Raum gemeinsam für alle (je nach Sichtbarkeit), ohne Raum nur auf diesem Gerät.
- **Gruppe** (nur im Raum): Kampf & Initiative, Raumcode, Einladung, Helden, Mitglieder; **Raum verlassen**.
- **Notizen:** **Menü** → **Notizen** öffnet ein kleines Fenster, das über allem schwebt – auch über der
  Karte im Vollbild – und offen bleibt, während man weiterspielt (Namen, Hinweise, offene Fragen …).
  An der Kopfzeile ziehen verschiebt es, die Ecke unten rechts ändert die Größe, **▾** (oder doppelt auf
  die Kopfzeile tippen) klappt es zur Kopfzeile ein, **×** schließt es (Menü → **Notizen schließen** ebenso).
  Der Text wird **nur auf diesem Gerät** gespeichert – je Raum getrennt, dazu eigene Notizen für „Ohne
  Raum“ – und niemand sonst sieht ihn, auch nicht der Meister. Lage, Größe und ob das Fenster offen ist,
  merkt sich das Gerät. (Das Feld **Notizen** im Heldenbogen gibt es weiterhin; es gehört zum Helden.)
- **Menü** (letzter Knopf der Tab-Leiste unten): oben Held, Raum, Rolle und Speicherstand; **Anderen
  Helden wählen** (Spieler im Raum), Export/Import, Einladung teilen, Raum verlassen bzw. „Mit einer
  Gruppe spielen“, App installieren, außerdem die Geräteeinstellungen:
  - **Farbmodus** Hell / Dunkel / Automatisch (folgt dem Handy). Der helle Modus hat starken Kontrast
    für draußen und helles Licht.
  - **Schriftgröße** Normal / Groß / Sehr groß – vergrößert die ganze App, auch Knöpfe.
  - **Bildschirm nicht ausschalten (am Spieltisch)** – das Handy bleibt an, solange die App offen ist
    (erscheint nur in Browsern, die das unterstützen, z. B. Chrome unter Android).
- **Bedienung am Handy:** Alle Knöpfe sind mindestens 44 px groß, die Tab-Leiste liegt unten in
  Daumenreichweite, Eingabefelder zoomen beim Antippen nicht (iPhone). Auf großen Bildschirmen
  steht der Heldenbogen zweispaltig.

## Helden aus Optolith übernehmen

Wer seine Helden mit [Optolith](https://github.com/elyukai/optolith-client) gebaut hat, muss nichts abtippen:

1. In Optolith den Helden öffnen → **Heldenbögen** → den **MapTool-Export** speichern (Datei `.rptok`).
2. Zusätzlich empfohlen: In der Heldenliste den Helden **exportieren** (Datei `.json`).
3. In der App: im Raum **„Helden aus Datei laden (Sicherung oder Optolith)“** (bzw. Menü → „Held aus Datei
   ersetzen …“), ohne Raum Menü → **„Held importieren …“** – und **beide Dateien zusammen** auswählen.

Danach zeigt die App, was übernommen wurde und was noch fehlt. Im Raum ist der Held damit sofort
auf dem Server gespeichert und für den Meister sichtbar.

- **Aus der `.rptok`:** Eigenschaften, LeP/AsP/KaP, SK, ZK, AW, INI, GS, Schicksalspunkte, AP gesamt und
  ausgegeben, alle Talente mit Probe, Spezialisierungen, Kampftechniken, Vorteile, Nachteile,
  Sonderfertigkeiten, Sprachen und Schriften (mit Stufe), Berufsgeheimnisse, Zauber, Rituale,
  Liturgien und Zeremonien (mit Probe), Waffen (TP inkl. Schadensbonus, AT/PA, Reichweite), Rüstung,
  Inventar und Geld.
- **Aus der `.json` zusätzlich:** Spezies, Erfahrungsgrad, persönliche Daten (Familie, Geburtsort,
  Alter, Größe, Gewicht, Sozialstatus …) und Gegenstandsarten – Tiere landen beim Packtier, Wagen
  beim Wagen.
- **Von Hand nachtragen:** Kultur und Profession, Haar-/Augenfarbe, Zaubertricks und Segnungen sowie
  Kosten/Dauer/Reichweite von Zaubern – diese Namen bzw. Angaben exportiert Optolith nicht.
- Nur die `.json` geht auch: Dann fehlen die Namen von Vorteilen, Sonderfertigkeiten und Zaubern
  (Optolith speichert dort nur Nummern), LeP, SK und ZK werden aus Spezies und Eigenschaften berechnet.
- Einen **PDF-Heldenbogen** kann die App nicht einlesen.

## Karte

**Meister**

1. Tab **Karte** → **Karte hochladen** (JPG, PNG oder WebP, z. B. Dungeon, Taverne, Landkarte).
   **Große Bilder (z. B. Stadtkarten) behalten ihre volle Auflösung** – bis 10 000 Punkte an der
   längsten Seite (höchstens 64 Millionen Bildpunkte; größere werden darauf verkleinert). Die App
   speichert dazu ein Vorschaubild (3000 Punkte) und die volle Auflösung in **Detailkacheln**; beim
   Hineinzoomen lädt jedes Gerät nur die Kacheln, die gerade zu sehen sind – so bleibt es auch am Handy
   flott. Während des Hochladens zählt der Knopf mit („volle Auflösung 12 / 60 …“). Sehr große Bilder
   lieber am Rechner hochladen: Ist das Bild für das Gerät zu groß, gibt es die Karte in normaler
   Auflösung (mit Hinweis). Handyfotos im HEIC-Format bitte vorher als JPG speichern.
   **Ganz Aventurien:** Unter **Karten** → **Offizielle Karten** → **Aventurien hinzufügen** legt die
   offizielle Aventurienkarte (Ina Kramer, aus dem Kartenpaket von Ulisses Spiele) als Karte im Raum
   an – mit Raster aus, zum Hineinzoomen in voller Auflösung. Die App bringt die Karte mit
   (`karten/aventurien.jpg`, unverändert); bei der Karte steht immer der Hinweis auf Urheber und
   Lizenz (siehe „Offizielle Karten und Lizenz“ unten). Gibt es sie im Raum schon, öffnet der Knopf
   sie nur. Figuren lassen sich auf der großen Karte z. B. als „Winzig (¼ Feld)“ aufstellen.
   Darunter (aufklappbar) die **Regionalkarten** mit mehr Einzelheiten – Nordwest-Aventurien, West- und
   Ostnivesenland, Orkland und Svellttal, Bornland, westliches und zentrales Mittelreich, Schildlande,
   Liebliches Feld, östliche Tulamidenlande, Khôm, Maraskan, Al'Anfa und das Regengebirge, Altoum und
   die Waldinseln (alle von Ina Kramer) – und die **politische Karte** „Politische Grenzen und
   Anspruchsgebiete 30 Hal“ (Michael Meyhöfer). Jede mit **hinzufügen** bzw. **öffnen**.
2. Eine neue Karte sieht zunächst **nur der Meister** („Vorbereitung“) – in Ruhe Figuren aufstellen,
   dann **Allen zeigen**. **Mehrere Karten offen:** Über der Karte stehen Tabs – die gezeigte Karte mit
   Auge 👁, daneben die Karten, die du gerade vorbereitest. Ein Tipp wechselt hin und her, × schließt
   den Tab (die Karte bleibt), **+ Karte** öffnet eine weitere oder lädt eine neue hoch. Während du eine
   andere Karte bearbeitest, sehen die Spieler weiter die gezeigte. **▴** vorn in der Tab-Zeile klappt
   die Kartenauswahl ein (mehr Platz für die Karte): Dann steht nur noch ein Knopf mit dem Namen der
   offenen Karte vorn in der Werkzeugleiste – antippen klappt sie wieder auf. Das Gerät merkt es sich. Unter **Karten** lassen sich alle
   Karten verwalten: öffnen, allen zeigen, ausblenden, umbenennen, löschen (mit allen Figuren darauf).
3. **Ausschnitt für die Spieler:** Karte so verschieben und zoomen, wie die Spieler sie sehen sollen
   (z. B. nur das Bornland auf der Aventurienkarte), dann **Ausschnitt** → **Diesen Ausschnitt den
   Spielern zeigen**. Die Karte der Spieler gleitet sofort dorthin, mit demselben Zoom – auch wer die
   App erst später öffnet, sieht diesen Ausschnitt. Mit **„Spieler sehen nur diesen Ausschnitt“**
   können sie nicht weiter heraus- oder wegschieben (hineinzoomen geht); passt ihr Bildschirm nicht
   genau, ist der Rest abgedeckt, und Figuren außerhalb sind versteckt. Ohne den Haken können sie sich
   danach frei umsehen; der Knopf ⌖ („Ausschnitt des Meisters zeigen“) bringt sie zurück. Der Meister sieht den
   Ausschnitt als gestrichelten Rahmen (🔒 durchgezogen, wenn begrenzt); **Zum Ausschnitt der
   Spieler** springt hin, **Aufheben** gibt die ganze Karte frei. Jede Karte hat ihren eigenen
   Ausschnitt; auf einer vorbereiteten Karte gilt er, sobald sie gezeigt wird.
4. **Raster:** an/aus, Feldgröße (oder „Felder in der Breite“), Versatz und Linienfarbe. Hat das Bild
   schon Kästchen, die Werte so einstellen, dass die Linien übereinander liegen. Bei sichtbarem
   Raster rasten Figuren beim Ablegen in die Felder ein (große Figuren mit 2 × 2 Feldern auf die Linien).
   **Stadtkarten:** Ein feines Raster (Feldgröße bis hinunter zu 2 Punkten, unter 10 in halben
   Schritten) macht die Figuren klein genug für Gassen und lässt tiefer hineinzoomen – so weit, dass
   ein Feld bis zu 240 Bildschirmpunkte groß wird. Weit herausgezoomt blendet die App die Rasterlinien
   aus (sonst wären sie nur ein grauer Schleier); Figuren bleiben dabei immer mindestens 6 Punkte groß.
5. **+ Figur:** Name, Anzahl (mehrere werden nummeriert: Ork 1, Ork 2 …), **Lebensenergie (LeP)** für
   Gegner und NSC (jede Figur startet mit vollen LeP, leer = ohne LeP), Größe (⅛ Feld bis 4 × 4 Felder – winzig z. B. für Ratten oder Figuren in engen Gassen),
   Farbe, optional ein Bild (wird quadratisch zugeschnitten) und **Verborgen** – verborgene Figuren
   sieht nur der Meister (z. B. für einen Hinterhalt). Gehört die Figur zu einem Helden, darf dessen
   Spieler sie bewegen; seine LeP stehen dann im Heldenbogen.
   **Gespeicherte Figuren:** **Für später merken** speichert die eingetragene Figur (Name, LeP,
   INI-Basis, Größe, Farbe, Bild) – auch aus **Figur bearbeiten** (dann ohne Nummer, z. B. „Ork“).
   Beim nächsten **+ Figur** stehen sie oben: ein Tipp füllt alles aus, Anzahl wählen, **Aufstellen**.
   **✎** öffnet sie zum Bearbeiten (Name – auch umbenennen –, LeP, INI-Basis, Größe, Farbe, Bild ändern
   oder entfernen; Figuren, die schon auf einer Karte stehen, bleiben, wie sie sind). Gleicher Name beim
   Merken ersetzt die alte, × löscht. Sie gehören zum Raum (der Kampagne), liegen auf dem Server
   und sind auf jedem Gerät des Meisters da; Spieler sehen sie nicht. Die **INI-Basis** steht im Kampf
   bei **+ Gegner** schon drin.
6. **Helden:** stellt alle Helden des Raums auf, die noch fehlen (mit ihrem Bild von einer früheren Karte).
7. **Figur antippen** wählt sie aus; ihre Werte gleiten als Pop-up über die Karte (am Handy von unten,
   am PC unten rechts) – die Karte selbst bleibt, wo sie ist:
   - **Held:** LeP, AsP, KaP und Schicksalspunkte mit − / + ändern oder direkt eintippen, Zustände
     (Schmerz, Belastung …) hoch- und runtersetzen. Die Änderung landet sofort im Heldenbogen des
     Spielers; trägt er gleichzeitig etwas anderes ein, bleibt beides erhalten. AsP und KaP stehen
     nur da, wenn der Held welche hat.
   - **Gegner/NSC:** LeP mit − / + ändern oder eintippen, dahinter das Maximum (ebenfalls eintippbar;
     eine unverletzte Figur hat danach wieder volle LeP). Ohne eingetragene LeP zählt − / + ab 0.
   - **Heldenbogen** öffnet den ganzen Bogen, **Figur bearbeiten** Name, Held, Größe, Farbe, Bild und
     Entfernen, **Verbergen/Zeigen** blendet die Figur für die Spieler aus und ein.
   - × oder ein Tipp auf eine freie Stelle der Karte hebt die Auswahl auf.
8. **Mehrere Figuren markieren** – wie am Desktop:
   - Maus: auf freier Fläche mit der linken Taste einen **Rahmen aufziehen**; ein Klick mit gedrückter
     **Strg**- oder **Umschalt**-Taste nimmt einzelne Figuren dazu oder heraus.
   - Handy/Tablet: Knopf **Auswählen** (gestricheltes Quadrat rechts), dann mit dem Finger einen Rahmen
     ziehen; nochmal tippen schaltet zurück aufs Verschieben.
   - Eine markierte Figur ziehen bewegt **alle gemeinsam**, die Aufstellung bleibt erhalten (jede rastet
     ins Raster ein). Das Panel listet die Figuren mit ihren LeP (Helden und Gegner) und kann alle zusammen
     verbergen, zeigen oder entfernen.
   - Tastatur: Pfeiltasten bewegen alle markierten um ein Feld, **Entf** entfernt sie (mit Rückfrage),
     **Esc** hebt die Auswahl auf, **Enter** auf einer Figur öffnet „Figur bearbeiten“.
9. **Stelle markieren (Ping)** – „Hier ist die Tür!“: Auf der gezeigten Karte eine Stelle **lange
   drücken** (Finger oder Maus, ohne zu ziehen), **Alt + Klick** oder Knopf **📍** (rechts an der Karte)
   und dann auf die Stelle tippen. Alle sehen dort ein paar Sekunden lang pulsierende Ringe. Liegt die
   Stelle bei jemandem außerhalb des Ausschnitts, gleitet seine Karte dorthin; wer gerade in einem
   anderen Tab ist, bekommt eine Meldung mit **Ansehen**. Auf einer vorbereiteten Karte (nur der
   Meister sieht sie) gibt es keinen Ping.
10. **Auf die Karte malen (Stift)** – Weg einzeichnen, Falle einkreisen, Raum einfärben, Pfeil zur
    Tür (auch die Spieler können malen, siehe unten): Knopf **✎** (rechts an der Karte) nimmt den Stift
    in die Hand, unten erscheint die Stiftleiste. Ein Finger bzw. die linke Maustaste malt; **zwei
    Finger** (bzw. rechte Maustaste oder Leertaste + Maus) verschieben und zoomen die Karte weiter.
    In der Leiste:

- **Werkzeuge:** **Stift** (freihand), **gerade Linie**, **Pfeil**, **Rechteck** und **Kreis/Ellipse**
  (aufziehen; mit gedrückter Umschalttaste: Quadrat, Kreis bzw. Linien in 45°-Schritten),
  **Farbeimer** und **Radierer** (über Zeichnungen wischen).
- **Farbeimer:** Antippen füllt die zusammenhängende Fläche, so wie man sie sieht – begrenzt von den
  Linien der Karte (z. B. Wände) und von allem, was schon gemalt ist. Größere Inseln (ein Tisch im
  Raum) bleiben frei, feine Sprenkel der Kartenstruktur werden mitgefüllt. Wer mit dem Eimer zieht,
  verschiebt die Karte. Gefüllt wird im sichtbaren Bereich (mit etwas Rand) – eine Fläche, die bis
  über den Bildschirmrand reicht, endet dort; dann herauszoomen und noch einmal tippen. Nochmal in
  dieselbe Füllung (gleiche Farbe) tippen legt keine zweite darüber.
- **Farben:** Rot, Gelb, Grün, Blau, Schwarz, Weiß und **Eigene Farbe** (bunter Kreis): Farbwähler
  des Geräts oder Hex-Wert eintippen (z. B. `#3A7BD5`); die zuletzt benutzten eigenen Farben stehen
  im Dialog zur Auswahl.
- **Strichstärke** mit dem Schieberegler frei einstellen – von hauchdünn (ein Hundertstel Feld, für
  feine Gassen auf Stadtkarten) bis dick (ein halbes Feld); der Punkt daneben zeigt die Stärke.
  Sie richtet sich nach der Feldgröße und wirkt so auf jeder Karte gleich. **Füllung** (Quadrat-Knopf,
  antippen wechselt: ohne → halb durchsichtig → deckend) für Rechteck, Kreis und Farbeimer (der
  Eimer füllt nie „ohne“, sondern dann halb durchsichtig). Am Handy steht der Schieberegler in einer
  eigenen Zeile über die ganze Breite.
- **Nur für mich** (Knopf mit den Personen bzw. 🔒): Was man malt, solange das Schloss an ist, sieht
  niemand sonst – auch nicht der Meister (bzw. die Spieler, wenn der Meister es nutzt). Praktisch für
  eigene Notizen, Pläne oder Markierungen. Antippen schaltet zurück auf „für alle“; schon gemalte
  Zeichnungen bleiben, wie sie gemalt wurden. „Alles löschen“ des Meisters lässt die privaten
  Zeichnungen der Spieler stehen.
- **↶ Rückgängig** (eigene letzte Zeichnung, am Rechner auch Strg + Z), **🗑 Alles löschen** (alle
  Zeichnungen, auch die der Spieler – mit Rückfrage) und **Fertig** (am Handy ✓) bzw. Esc legt den
  Stift weg.

Figuren lassen sich beim Malen nicht verschieben. Jede Zeichnung erscheint, sobald man den Finger
hebt, bei allen, die die Karte sehen; auf einer vorbereiteten Karte erst, wenn sie gezeigt wird.
Flächen des Farbeimers liegen unter den Linien. Die Zeichnungen gehören zur Karte: Sie bleiben, bis
sie gelöscht werden, und verschwinden mit der Karte. Der Radierer des Meisters erfasst alle
Zeichnungen. Werkzeug, Farbe, Stärke, Füllung und „nur für mich“ merkt sich das Gerät.

- **Zeichnungen ausblenden:** Das **Auge** rechts an der Karte (erscheint, sobald etwas gemalt ist)
  blendet alle Zeichnungen aus – **nur auf dem eigenen Gerät**, die anderen sehen sie weiter. Dann
  ist das Auge durchgestrichen und zeigt, wie viele ausgeblendet sind; nochmal antippen blendet sie
  wieder ein. Wer den Stift nimmt, sieht sie automatisch wieder. Das Gerät merkt sich die Wahl.
- **Malrecht:** Unter **Gruppe** → **Mitglieder** steht bei jedem Spieler **✎ darf malen** – antippen
  sperrt das Malen für ihn (**✎ gesperrt**), nochmal antippen erlaubt es wieder. **Malen für alle
  sperren** und **Allen erlauben** schalten alle Spieler auf einmal (auch wer später beitritt, darf
  zunächst malen). Gesperrte Spieler verlieren den Stift sofort und bekommen einen Hinweis; ihre
  schon gemalten Linien bleiben, löschen dürfen sie sie weiterhin. Der Meister malt immer.

**Karte selbst bauen (Karten-Editor)**

Statt ein Bild hochzuladen, baut der Meister eine Karte aus fertigen Objekten: **Karte bauen** (bei
leerer Karte) oder **Karten → Karten-Editor öffnen**. Der Editor füllt den ganzen Bildschirm; oben
wählt man das Werkzeug:

- **Karte:** **Automatisch erstellen** würfelt eine fertige Karte zur **Vorlage** – Wald (Lichtung,
  Weg, viele Bäume), Dorf (Straßen, Platz mit Brunnen, Häuser mit der Tür zur Straße, Felder mit Zaun),
  Lager (Feuer, Zelte im Kreis, Kisten und Fässer), Fluss (Sandbänke, Schilf, Brücke mit Weg) oder
  Höhle (Felswände, Wasserstellen, Eingang links). Jeder Klick ergibt eine neue Karte; **Rückgängig**
  holt die vorige zurück. **Größe** klein (20 × 15 Felder), mittel (30 × 20) oder groß (40 × 28),
  **Leere Karte** fängt ohne Objekte an, **Boden** wechselt den Untergrund (Gras, Waldboden, Erde,
  Sand, Steinboden, Schnee, Holzdielen), dazu der **Name**.
- **Objekte:** Natur (Laub- und Nadelbaum, Busch, Stein, Felsbrocken, Baumstumpf, Blumen, Schilf),
  Gebäude (Hütte, Haus, Turm, Zelt, Mauer, Zaun, Brücke) und Ausstattung (Lagerfeuer, Brunnen, Kiste,
  Fass, Tisch, Karren). Objekt wählen, auf die Karte tippen – es wird gesetzt und ist gleich gewählt.
  Bäume, Steine usw. bekommen dabei eine zufällige Drehung und ein eigenes Aussehen.
- **Gelände:** Weg, Pflaster, Wasser, Gras, Erde, Sand, Dielen und Fels mit dem Finger malen
  (Pinsel 1 Feld bis groß); der **Radierer** stellt den Boden wieder her.
- **Auswählen:** Objekt antippen und ziehen. Für das gewählte Objekt (in jedem Werkzeug): drehen
  (↺ ↻ in 45°-Schritten), kleiner/größer, **Variante** (anderes Aussehen), **Kopie**, **Entfernen**.
- Unten: **↶** (Rückgängig), **Raster** (Hilfslinien nur im Editor) und **Einrasten** (Objekte liegen
  genau auf den Feldern). Zoomen mit + / − rechts auf der Karte, ⛶ zeigt die ganze Karte. Ein Finger
  verschiebt die Ansicht (beim Malen: zwei Finger). Am Rechner: Strg + Mausrad zoomt, **Entf** löscht
  das gewählte Objekt, **Strg + Z** macht rückgängig.

**Speichern** zeichnet das Kartenbild (64 Bildpunkte je Feld) und legt es wie eine hochgeladene
Karte an – mit eingeschaltetem Raster, ein Feld der Karte ist genau ein Rasterfeld. Bis zum Zeigen
sieht sie nur der Meister. Gebaute Karten merken sich ihren Aufbau: In **Karten** steht bei ihnen
**Bearbeiten**. Dabei bleibt die Größe gleich, sodass Figuren an ihrem Platz bleiben; Spieler sehen
die geänderte Karte sofort. Ungespeicherte Änderungen gehen nicht aus Versehen verloren: Schließen
fragt nach.

**Spieler**

- **Malen:** Auch Spieler haben den Stift **✎** – auf der gezeigten Karte, mit derselben Stiftleiste
  wie der Meister (Formen, Farbeimer, eigene Farben), solange der Meister es ihnen nicht gesperrt hat
  (unter **Gruppe** steht dann „Malen gesperrt“). Was jemand malt, sehen alle sofort. Rückgängig,
  Radierer und **Meine Zeichnungen löschen** wirken bei Spielern nur auf die eigenen; die Zeichnungen
  des Meisters und der anderen bleiben. Solange der Stift aktiv ist, verschwinden am Handy die Knöpfe „Werte“ und „Proben“ –
  **Fertig** bringt sie zurück.
- **Ausschnitt des Meisters:** Hat der Meister einen Ausschnitt festgelegt, gleitet die Karte dorthin
  (mit seinem Zoom). Ist er begrenzt, kommt man nicht darüber hinaus – der Rest ist abgedeckt.
- **Meine Figur aufstellen:** Steht die eigene Figur noch nicht auf der gezeigten Karte, stellt man sie
  selbst auf – mit Farbe und auf Wunsch eigenem Bild (sonst das Bild der letzten Figur). Danach ziehen.

**Alle – der Spielbildschirm**

Der Tab **Karte** ist der Spielbildschirm und öffnet sich beim Betreten des Raums (Spieler wählen nach dem
Beitreten erst im Tab **Held** ihren Helden). Wer einen Helden geöffnet hat, hat dort alles zum Spielen:

- **„Werte“:** LeP, AsP, KaP und Schicksalspunkte mit − / + ändern oder eintippen, Zustände
  (Schmerz, Betäubung …) hoch- und runtersetzen – wie im Heldenbogen, sofort für alle. Die Zustände
  lassen sich zuklappen; die Zeile „Zustände“ nennt dann die aktiven (z. B. „Schmerz II“).
- **„Proben“:** alle Proben zum Antippen – Eigenschaften, Kampf (Ausweichen, Initiative, Waffen),
  alle Talente nach Gruppen, Zauber und Liturgien, Kampftechniken; ganz oben die zuletzt gewürfelten.
  **Probe suchen:** ein paar Buchstaben tippen („sinn“, „körper“, „igni“). Es öffnet sich derselbe
  Probendialog wie im Heldenbogen; der Wurf landet im Protokoll.
- Am PC nimmt die Karte die ganze Breite ein (nur schmaler Rand); Werte und darunter Proben stehen
  rechts am Rand. Die Zustände sind dort zunächst zugeklappt, damit die Proben Platz haben (das Gerät
  merkt sich, ob man sie offen lässt). Am Handy kommen beide als Schublade: Knopf unten links (zeigt
  LeP/AsP) bzw. **Proben** unten rechts; Tipp auf die eigene Figur öffnet die Werte, × oder Esc schließt.
- **Meister:** Oben in den Werten steht für jeden Helden im Raum ein Knopf mit Name und LeP – ein Tipp
  wählt, wessen Werte und Proben dort stehen (derselbe Held wie im Tab **Held**; das Gerät merkt ihn sich).
  Am Handy öffnen Knöpfe in der Werkzeugleiste (**Helden wählen** bzw. **Werte: Name** und **Proben**) die
  Schubladen – so liegt über der Karte nichts, was Figuren verdeckt.
- **Favoriten ☆:** Neben jeder Probe ein Stern – gemerkte Proben (z. B. Angriff und Parade der Waffe,
  Ausweichen) stehen oben unter „★ Favoriten“ und im Kampf als Schnellknöpfe. Sie werden im Helden
  gespeichert, gelten also auf jedem Gerät.
- **Letzte Würfe** als Fenster links oben auf der Karte, live für alle (gleiche Sichtbarkeit wie im
  Protokoll): die letzten acht, neueste oben; **Protokoll ›** führt zum ganzen Protokoll. Mit **×** klickt
  man das Fenster weg – dann bleibt nur der Knopf **Würfe**, und jeder neue Wurf springt dort ein paar
  Sekunden als Hinweis auf (Antippen öffnet das Fenster wieder). Anfangs ist das Fenster am PC offen und
  am Handy zu; das Gerät merkt sich die Wahl. Auch im Vollbild der Karte zu sehen.

**Kampf auf dem Spielbildschirm**

1. Der Meister tippt **⚔ Kampf** – der Kampf läuft sofort, über der Karte erscheint die Kampfleiste.
2. Alle Spieler bekommen die Meldung „Kampf! Würfle deine Initiative“ (mit Knopf **Würfeln**) und in der
   Kampfleiste den großen Knopf **Initiative würfeln**. Der Meister sieht, wer noch fehlt, und kann
   für sie würfeln.
3. **+ Gegner:** Gegner von der Karte mit einem Tipp übernehmen – INI-Basis je Art eintragen (wird für den
   nächsten Kampf gemerkt), jede Figur behält ihren Namen (Ork 1, Ork 3 …); weitere Gegner von Hand.
4. **Start ▶ / Weiter ▶** – wer dran ist, ist hervorgehoben; wer selbst dran ist, sieht „Du bist am Zug!“
   und hat seine Favoriten (Angriffe …) direkt in der Leiste. **Ende** beendet den Kampf für alle.
   **Zug beenden ▶:** Ist ein Held dran, beendet sein Spieler den Zug selbst – der Nächste ist sofort
   für alle dran (nach dem Letzten beginnt die nächste Runde; Tote mit 0 LeP werden übersprungen). Das geht nur, solange der eigene Held am
   Zug ist; zweimal tippen schaltet nicht doppelt weiter. Gegner schaltet weiterhin der Meister weiter,
   und er kann jederzeit mit ◀ zurück.
   (Werte anpassen und Einträge entfernen geht weiterhin im Tab **Gruppe**.)
   **Meister:** Kommt ein Held an die Reihe, springen Werte und Proben automatisch zu ihm (samt seinen
   Favoriten in der Kampfleiste). Ist ein Gegner dran, bleibt der zuletzt gezeigte Held stehen. Während
   eines Zuges kann der Meister frei einen anderen Helden wählen – gesprungen wird erst beim nächsten
   Zugwechsel.

- **Lebensbalken** unter den Figuren:
  - **Helden:** genauer Balken für alle – so sieht die Gruppe, wie es um jeden steht.
  - **Gegner und NSC** (wenn der Meister LeP eingetragen hat): Balken aus vier Vierteln. Spieler sehen
    nur, in welchem Viertel der Gegner steckt (voll gefüllte Abschnitte), nicht die genauen LeP; der
    Meister sieht den Balken genau. Die Viertel passen zu den Schmerzstufen (¾, ½, ¼).
  - Grün über der Hälfte, gelb bis zu einem Viertel, rot darunter; ohne LeP wird die Figur grau.
  - Weit herausgezoomt stehen Balken (wie Namen) nur bei der eigenen Figur, der Figur am Zug und der
    ausgewählten – herangezoomt bei allen.
- Karte mit einem Finger verschieben, mit zwei Fingern (oder Mausrad, Knöpfe + und −) zoomen,
  ◎ zeigt die ganze Karte, ⛶ schaltet auf Vollbild. Mit der Maus verschiebt man die Karte mit der
  rechten (oder mittleren) Taste bzw. mit gedrückter Leertaste – beim Meister zieht die linke Taste ja
  den Auswahlrahmen. Hineinzoomen geht bis achtfach – mit feinem Raster weiter (siehe **Raster**).
- **Scharf beim Hineinzoomen:** Kurz nach dem Zoomen zeichnet die App den sichtbaren Ausschnitt in
  Bildschirmauflösung neu – bei großen Karten aus den Detailkacheln (volle Auflösung). Reicht auch
  die nicht (oder bei älteren Karten ohne Detailkacheln), rechnet sie den Ausschnitt **automatisch
  hoch und schärft ihn nach**: Linien, Hauskanten und Schrift werden klarer, ohne helle Ränder. Das
  gilt für alle Karten, auch für schon hochgeladene. Was im Bild nicht drin ist (z. B. einzelne Gassen
  auf einer grob gezeichneten Stadtkarte), kann das Hochrechnen aber nicht erfinden – für richtig
  scharfe Gassen eine hochaufgelöste Karte hochladen.
- Figuren, Namen und Figurenbilder bleiben auch stark vergrößert scharf (sie werden in echter
  Bildschirmgröße gezeichnet, nicht mit der Karte hochskaliert). Figurenbilder werden mit bis zu
  512 × 512 Punkten gespeichert; ältere, kleinere Bilder einfach neu hochladen („Figur bearbeiten“).
  Weit herausgezoomt blenden sich Namen aus – außer bei der eigenen und der Figur am Zug.
- Figuren ziehen (Drag & Drop): Der Meister jede Figur, Spieler nur die eigene. Am Computer bewegen
  die Pfeiltasten eine ausgewählte Figur um ein Feld.
- Alles erscheint sofort bei allen. Läuft ein Kampf, leuchtet die Figur, die am Zug ist
  (Helden über den Helden, Gegner über den Namen – z. B. „Ork 1“ im Kampf und auf der Karte).
- Bilder werden nach dem ersten Laden auf dem Gerät gespeichert und nicht erneut heruntergeladen
  (Detailkacheln in einem eigenen Speicher, damit sie die Karten- und Figurenbilder nicht verdrängen).
  Die Karte selbst braucht eine Verbindung; ohne Netz zeigt der Tab einen Hinweis.

## Offizielle Karten und Lizenz

Die mitgelieferten Karten im Ordner `karten/` (Aventurien, 14 Regionalkarten von Ina Kramer und die
politische Karte von Michael Meyhöfer) stammen unverändert aus dem **Kartenpaket**, das Ulisses Spiele
für DSA-Fanprojekte bereitstellt (© Ulisses Spiele). Sie dürfen unter der
[Lizenzvereinbarung zum Ulisses-Kartenpaket](https://de.wiki-aventurica.de/wiki/Kartenpaket/Lizenz)
nicht-kommerziell genutzt und weitergegeben werden – mit Verweis auf die Lizenz und ohne die Hinweise
auf den Karten (Fanprojekt-Logo, „Mit freundlicher Genehmigung der Ulisses-Spiele GmbH“) zu verändern.
Diese App ist ein kostenloses DSA-Fanprojekt; bei jeder dieser Karten steht in der App der Hinweis auf
Urheber und Rechte mit Link zur Lizenz. Mehr dazu in `karten/LIZENZ.md`. Die Lizenz der App selbst gilt
nicht für die Karten.

## Fehlerbehebung

| Meldung                                                     | Lösung                                                               |
| ----------------------------------------------------------- | -------------------------------------------------------------------- |
| „Server noch nicht eingerichtet“                            | `js/config.js` ausfüllen (Schritt 4).                                |
| „Anonyme Anmeldung ist im Supabase-Projekt ausgeschaltet …“ | Schritt 2 nachholen.                                                 |
| „Die Datenbank in Supabase ist älter als die App …“         | Knopf **So geht’s**: Skript kopieren, im SQL Editor einfügen, Run.   |
| „Die App ist älter als eure Datenbank“                      | Seite neu laden (am Handy notfalls zweimal).                         |
| „Der Supabase-Schlüssel in js/config.js ist ungültig.“      | URL und anon-Key erneut kopieren.                                    |
| „Keine Verbindung zum Server …“                             | Internet prüfen; ist das Projekt pausiert, im Dashboard **Restore**. |
| „Kein Raum mit diesem Code gefunden.“                       | Code prüfen (Groß-/Kleinschreibung ist egal).                        |
| Nach einem Update ist noch die alte Version zu sehen        | Seite mit Strg+F5 (am Handy: zweimal) neu laden.                     |
| „Die App konnte nicht geladen werden …“                     | Werbe-/Tracker-Blocker für die Seite ausschalten, dann neu laden.    |
| „Der Speicher für Kartenbilder fehlt …“                     | `supabase/schema.sql` erneut ausführen (legt den Speicher an).       |
| „Dieses Bild kann der Browser nicht öffnen …“               | Bild als JPG oder PNG speichern (z. B. HEIC-Fotos vom iPhone).       |

## Tests

Webserver wie oben starten und <http://localhost:8000/tests/rules.test.html> öffnen. Die Seite prüft
Regeln, Würfel, Heldenmodell (inkl. Inventar-Gruppen), Proben, Zusammenführen gleichzeitiger Änderungen, den Abgleich,
das gemeinsame Protokoll, die Kampfreihenfolge sowie Raster, Einrasten, Zoom, Auswahlrahmen,
gemeinsames Bewegen, Ping, den Karten-Editor (Gelände malen, Objekte setzen, drehen, einrasten,
der Zufallsgenerator für alle Vorlagen und Größen) und die Karten-Steuerung
(mit Attrappen statt Server). Oben steht „Alle … Tests bestanden ✓“ oder fehlgeschlagene Tests
erscheinen rot mit erwartetem und erhaltenem Wert. Die fünf Pflicht-Testfälle stehen ganz oben.

## Technisches

- **supabase-js** wird in fester Version vom CDN jsDelivr geladen, mit Integritätsprüfung (SRI).
  Wer die Version ändert, muss in `js/supabase.js` auch den Hash anpassen:
  `curl -s <URL> | openssl dgst -sha384 -binary | openssl base64 -A`
- Würfe werden auf dem eigenen Gerät mit `crypto.getRandomValues` gewürfelt. Verdeckte Würfe sieht
  der Spieler in der App nicht; wer sich im Browser in die Datenübertragung einliest, könnte sie
  finden – für eine Runde unter Freunden ist das so gewollt einfach gehalten. Dasselbe gilt für die
  LeP von Gegnern: Die App zeigt sie Spielern nur in Vierteln, übertragen werden sie mit der Figur
  genau. Für die Lebensbalken spiegelt die Datenbank die LeP jedes Helden auf seine Figuren (sonst
  dürfen Spieler fremde Heldenbögen nicht lesen – daran ändert sich nichts).
- **Offline-Speicher (Service Worker, `sw.js`):** Mit Verbindung kommen Seite und App-Dateien immer
  frisch vom Server (am Browser-Cache vorbei), ohne Verbindung – oder wenn das Netz länger als
  4 Sekunden braucht – aus dem Speicher. Anfragen an Supabase (Helden, Würfe, Anmeldung) werden nie
  zwischengespeichert – dafür sorgt die App selbst mit Gerätespeicher und Warteschlange.
- **Updates:** Geänderte Dateien auf GitHub Pages (auch `js/config.js`) gelten beim nächsten Öffnen
  der App. Ändert sich `sw.js`, lädt sich die geöffnete App nach wenigen Sekunden einmal selbst neu.
  Hat sich `supabase/schema.sql` geändert, das Skript einmal erneut im SQL Editor ausführen (es darf
  mehrfach laufen, Räume, Helden und Karten bleiben erhalten). Die App prüft beim Start, ob ihr Stand
  zur Datenbank passt (`schema_version()` in `schema.sql` und `SCHEMA_VERSION` in `js/supabase.js` –
  bei jeder Schemaänderung beide hochzählen), und bietet sonst den Knopf **So geht’s** an: Skript
  kopieren, SQL Editor des eigenen Projekts öffnen, einfügen, Run.
  Bei größeren Updates am besten in `sw.js` die Versionsnummer in `CACHE_NAME` erhöhen
  (z. B. `'dsa5-app-v4'` → `'dsa5-app-v5'`): Dann wird der alte Speicher vollständig gelöscht.
- **Kartenbilder** liegen im nicht öffentlichen Supabase-Speicher `karten` unter `<Raum-ID>/…`:
  Sehen dürfen sie nur Mitglieder des Raums, hochladen und löschen nur der Meister. Nicht mehr
  benutzte Bilder löscht die App beim Entfernen von Karten und Figuren. Ob Spieler eine Karte
  sehen, entscheidet die Datenbank (gezeigte Karte, verborgene Figuren) – nicht nur die App. Auch das
  Malrecht prüft die Datenbank: Gesperrte Spieler können keine Zeichnung speichern, und sperren oder
  erlauben kann nur der Meister (`set_draw_permission`). Private Zeichnungen („nur für mich“) liefert
  die Datenbank nur an den, der sie gemalt hat – auch nicht live an andere Geräte.
- **Gebaute Karten** (Karten-Editor) zeichnet der Browser selbst – alle Objekte und Gelände sind
  Code (`js/map-render.js`), es gibt keine Bilddateien dafür. Gespeichert wird das fertige Bild wie
  bei hochgeladenen Karten, dazu der Aufbau als JSON in `maps.scene` (Gelände als Zeichenkette, ein
  Zeichen je Feld, und die Objektliste – höchstens 800 Objekte). Der Zufallsgenerator ist
  wiederholbar: gleiche Vorlage, Größe und Startwert ergeben dieselbe Karte. Beim Bearbeiten ersetzt
  die App das Bild und räumt das alte auf.
- **Werbe- und Tracker-Blocker** (z. B. in Opera GX, Brave, uBlock Origin) sperren Dateien auch nach
  ihrem Namen. Schon eine gesperrte Datei verhindert den Start der ganzen App. Deshalb heißt z. B. die
  Protokoll-Ansicht `protocol-view.js` und nicht `log-view.js` (steht in EasyPrivacy). Neue Dateien
  besser nicht `log-view.js`, `analytics.js`, `tracking.js`, `ads.js` o. Ä. nennen.
- Nutzereingaben werden nie als HTML eingefügt (`js/ui/dom.js`), damit niemand über Heldennamen
  o. Ä. Code in fremde Browser schleusen kann.

## Dateistruktur

```
index.html               Einstieg der App
.nojekyll                GitHub Pages: Dateien unverändert ausliefern
manifest.webmanifest     App-Beschreibung für die Installation (Name, Symbole, Farben)
sw.js                    Service Worker: App offline starten
icons/                   App-Symbole (SVG und PNG, auch für iPhone und Android)
css/style.css            Gestaltung (mobile-first, Hell/Dunkel, Schriftgrößen)
supabase/schema.sql      Tabellen, Zugriffsregeln (RLS), Funktionen, Realtime
js/config.js             Supabase-URL und öffentlicher anon-Key
js/app.js                Start: Startseite, Raum oder „Ohne Raum“
js/mode-room.js          Raum-Modus: verbinden, Held öffnen, live abgleichen, Gruppe, Karte
js/room-map.js           Karte im Raum: laden, live aktuell halten, Aktionen (Meister/Spieler)
js/map.js                Karte als reine Funktionen: Raster, Einrasten, Aufstellen, Zoom, Auswahl, Ping
js/map-api.js            Karte auf dem Server: Karten, Figuren, Bilder (Storage), Realtime
js/official-maps.js      Mitgelieferte offizielle Karten (Aventurien, Regionen, politisch), Lizenzhinweis
karten/                  Karten aus dem Ulisses-Kartenpaket (unverändert) und LIZENZ.md
js/image.js              Bilder vor dem Hochladen verkleinern bzw. zuschneiden, gebaute Karten umwandeln
js/map-editor.js         Karten-Editor als reine Funktionen: Szene, Gelände, Objekte, Zufallsgenerator
js/map-render.js         Gebaute Karten zeichnen: Boden, Gelände mit weichen Rändern, alle Objekte
js/room-log.js           Gemeinsames Würfelprotokoll (Server, Warteschlange für offline)
js/room-combat.js        Kampf im Raum: speichern, Initiative-Würfe übernehmen, „am Zug“
js/combat.js             Kampfreihenfolge als reine Funktionen (Initiative, Runden)
js/mode-local.js         Modus „Ohne Raum“: Held nur auf diesem Gerät
js/supabase.js           Server: supabase-js laden, anonym anmelden, Fehlermeldungen
js/room.js               Räume erstellen/beitreten/verlassen, Sitzung, Eingaben prüfen
js/optolith.js           Import aus Optolith: MapTool-Token (.rptok) und Heldendatei (.json)
js/hero-files.js         Gewählte Helden-Dateien erkennen (Sicherung, .rptok, Optolith-.json)
js/zip.js                Dateien aus ZIP-Archiven lesen (die .rptok ist ein ZIP)
js/sync.js               Helden laden/speichern, Offline-Speicher, Realtime
js/merge.js              Gleichzeitige Änderungen zusammenführen (Drei-Wege-Merge)
js/rules.js              Reine DSA5-Regel-Logik (kein DOM, kein Zufall)
js/dice.js               Würfeln mit crypto.getRandomValues, Würfelausdrücke wie 2W6+3
js/data/talents.js       Stammdaten: 59 Talente, Kampftechniken, Zauberarten
js/sheet.js              Heldenmodell: Standardheld, Reparieren, Export/Import, abgeleitete Werte
js/checks.js             Proben ausführen (Held + Würfel + Regeln → Protokolleintrag), Schicksalspunkte
js/format.js             Texte für Ergebnisse und Modifikatoren
js/store.js              Hält den Helden und meldet Änderungen an die Ansichten
js/saver.js              Speichern mit Verzögerung (Debounce) und Statusanzeige
js/log.js                Sichtbarkeit von Würfen, Würfelprotokoll dieses Geräts
js/storage.js            Sicherer Zugriff auf localStorage
js/pwa.js                Service Worker anmelden, App installieren, Bildschirm anlassen
js/util.js               Allgemeine Hilfsfunktionen
js/ui/shell.js           Rahmen: Tabs mit Menü und Speicherstatus, Ansichten
js/ui/home-view.js       Startseite (Raum beitreten/erstellen, ohne Raum)
js/ui/group-view.js      Tab „Gruppe“ (Meister-Übersicht)
js/ui/combat-view.js     Kampfkarte: Initiative-Reihenfolge, wer ist am Zug
js/ui/map-view.js        Tab „Karte“: Werkzeugleiste, Hinweise, Raster einstellen
js/ui/map-stage.js       Karte zum Anfassen: verschieben, zoomen, Figuren auswählen und ziehen, Ping
js/ui/map-inspector.js   Meister: Panel für ausgewählte Figuren (LeP, AsP, Zustände, verbergen …)
js/ui/play-panels.js     Spielbildschirm: Seiten „Werte“ (links) und „Proben“ (rechts, mit Favoriten)
js/ui/play-combat.js     Spielbildschirm: Kampfleiste, Initiative, Gegner von der Karte
js/ui/play-log.js        Spielbildschirm: letzte Würfe
js/ui/schema-help.js     Anleitung „Datenbank aktualisieren“ (Skript kopieren, SQL Editor öffnen)
js/check-search.js       Proben suchen (Talente, Zauber, Eigenschaften, Kampf), zuletzt gewürfelt
js/ui/map-dialogs.js     Meister: Karten verwalten, Figuren aufstellen und bearbeiten
js/ui/map-editor-view.js Meister: Karten-Editor (bauen, automatisch erstellen, speichern, bearbeiten)
js/ui/visibility-control.js  Auswahl „Öffentlich / Nur Meister / Verdeckt“
js/ui/hero-choice.js     Held anlegen/übernehmen, Verbindungszustände
js/ui/hero-file.js       Held als JSON sichern und laden, Importbericht (Optolith)
js/ui/dom.js             Sicheres Erzeugen von Elementen (nie innerHTML mit Nutzerdaten)
js/ui/fields.js          An den Helden gebundene Eingabefelder
js/ui/dialog.js          Dialoge (am Handy als Blatt von unten)
js/ui/toast.js           Meldungen, auch Fehler und „Rückgängig“
js/ui/check-dialog.js    Probendialog (mit Aufschlüsselung der Erschwernisse)
js/ui/sheet/info.js      Das „i“: Kurzfassung, Link zum Regel-Wiki, eigene Beschreibung
js/descriptions.js       Beschreibungen nachschlagen (Namen vergleichen, Links zum Regel-Wiki)
js/data/beschreibungen.js  Kurzfassungen in eigenen Worten und direkte Links ins Regel-Wiki
js/ui/roll-view.js       Darstellung von Würfen (Dialog und Protokoll)
js/ui/roll-actions.js    Würfelknöpfe → Probenbeschreibung
js/ui/dice-view.js       Tab „Würfeln“
js/ui/protocol-view.js   Tab „Protokoll“
js/ui/menu.js            Menü mit Geräteeinstellungen
js/ui/theme.js           Hell-/Dunkelmodus und Schriftgröße
js/ui/segmented.js       Umschalter mit mehreren Optionen (z. B. Hell/Dunkel/Automatisch)
js/ui/sheet/*.js         Heldenbogen: Bereiche, berechnete Anzeigen, Steuerung
tests/rules.test.html    Testseite – prüft alles automatisch
tests/*.test.js          Testfälle
```

## Regelentscheidungen

Diese Punkte sind in `js/rules.js` bzw. `js/checks.js` umgesetzt. Falls eure Runde es anders spielt, lässt sich das
jeweils an einer Stelle ändern:

- **Modifikatoren:** positiv = Erleichterung, negativ = Erschwernis. Bei Fertigkeitsproben gilt der
  Modifikator für alle drei Eigenschaften.
- **Kritischer Erfolg (zwei 1er):** Die Probe gelingt immer, die QS ergibt sich aus den übrigen FP,
  mindestens aber QS 1. Drei 1er = spektakulärer Erfolg.
- **Patzer (zwei 20er):** Die Probe misslingt immer. Drei 20er = spektakulärer Patzer.
- **W20-Proben (Eigenschaft, AT, PA, Ausweichen, Fernkampf):** Eine 1 gelingt immer, eine 20 misslingt
  immer. Nach einer 1 bzw. 20 folgt ein Bestätigungswurf gegen denselben Wert: gelingt er nach einer 1 →
  kritischer Erfolg; misslingt er nach einer 20 → Patzer.
- **Zustände:** −1 je Stufe, einzeln abschaltbar, zusammen höchstens −5 (DSA5-Regel).
  Automatischer Schmerz aus LE (I ≤ ¾, II ≤ ½, III ≤ ¼, IV ≤ 5 LE) wird zu einem eingetragenen
  Schmerz (z. B. durch Gift) addiert, höchstens Stufe IV.
- **Belastung (Regelwerk S. 32, 246):** Die BE einer Rüstung ist die Zahl ihrer Belastungsstufen.
  Belastung erschwert je Stufe Talente mit „Belastung: ja“ (laut Regel-Wiki 31 von 59), Angriff
  (auch Fernkampf – die Regel nennt nur „AT“, so in der App entschieden), Verteidigung und INI um 1
  und senkt die GS um 1; Stufe IV heißt handlungsunfähig. Manche Rüstungen geben zusätzlich −1 GS und
  −1 INI. Belastungsgewöhnung lässt eine Rüstung je Stufe zwei Zeilen der Rüstungstabelle nach oben
  wandern (Platte mit Stufe I behindert wie Kette) – also eine Belastungsstufe weniger.
- **Schicksalspunkt (Neuwurf):** Ein, zwei oder alle Würfel einer Probe dürfen neu geworfen werden,
  das neue Ergebnis ist bindend. Nach einem Patzer ist kein Neuwurf möglich.
- **Zauber- und Liturgiekosten:** Bei gelungener Probe volle Kosten, bei misslungener die Hälfte
  (kaufmännisch gerundet, mindestens 1). Der Betrag lässt sich vor dem Abziehen noch anpassen.
- **Abgeleitete Kampfwerte (als Rechenhilfe):** AT = KtW + MU-Bonus, PA = KtW/2 (aufgerundet) + Bonus
  der besten Leiteigenschaft, FK = KtW + FF-Bonus, Bonus = +1 je volle 3 Punkte über 8.
  Ausweichen = GE/2, INI-Basis = (MU+GE)/2, jeweils kaufmännisch gerundet.
- **Spezialisierung:** Eine passende Fertigkeitsspezialisierung erhöht den FW um 2 (im Probendialog wählbar).
- **Initiative:** INI-Basis + 1W6. Bei Gleichstand zuerst der höhere INI-Basiswert, dann ein Stechwurf.
- **Zufall:** ausschließlich `crypto.getRandomValues` mit Verwerfungsverfahren, damit alle Seiten
  eines Würfels exakt gleich wahrscheinlich sind.
