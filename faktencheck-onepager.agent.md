# Faktencheck-Onepager: Arbeitsanweisung für einen Agenten
<!-- Created in collaboration with Claude Fable 5.2 - use at your own risk, no financial advice, Eltern haften für ihre Kinder! ;) -->
<!-- SPDX-License-Identifier: MIT | Copyright (c) 2026 Christoph 'gizmo64k' Mütze, [www.indiepixel.de](https://www.indiepixel.de) -->


Diese Datei beschreibt, wie dark themed Faktencheck-Seiten entstehen: wie aus einer Behauptung eine prüfbare Frage wird, wie recherchiert und gerechnet wird, wie die Seite aussieht und wie sie vor der Auslieferung geprüft wird. Die Anhänge enthalten das vollständige CSS, die Diagramm-Funktionen, ein Seitengerüst und das Prüfskript.

Im Paket liegen dieselben Teile als Dateien: `template/` (Kopf, Beispielseite, Diagramm-Funktionen, Bau- und Prüfskript), `fonts/` (Schriften) und `example/` (gebaute Beispielseite mit erfundenen Zahlen).

## Für wen die Seiten sind

Die Seite wird z. B. als Link in einen Chat unter Bekannten gestellt. Dort hat jemand etwas behauptet, und mindestens ein Leser glaubt der Aussage nicht. Die Seite hilft beiden Seiten, sich ein faktenbasiertes Urteil zu bilden.

Daraus folgt alles Weitere:

- Das Urteil steht ganz oben und ist ein Wort.
- Jede Zahl führt mit einem Klick zu ihrer Quelle. Wer misstraut, soll selbst nachsehen können.
- Was an der Behauptung stimmt, steht genauso deutlich da wie das, was nicht stimmt. Eine Seite, die nur widerlegt, wäre parteiisch.
- Die Seite spricht über Aussagen, nie über Personen.

## Das Ergebnis

Ein Ordner mit `index.html`, acht Schriftdateien und der Schriftlizenz. Die HTML-Datei enthält CSS, Daten und JavaScript selbst und lädt nichts von außen. Sie funktioniert bei 400 Pixel Breite ohne waagerechtes Scrollen.

Aufbau von oben nach unten:

1. Kopf: Dachzeile, Überschrift als Frage, Urteil mit einem Absatz, hervorgehobener Kernsatz, Sprungmarken.
2. Vier bis sechs Kennzahl-Kacheln.
3. Je Behauptung ein Abschnitt: Behauptung, Überschrift mit dem Befund, ein bis drei Absätze, Diagramm, aufklappbare Zahlen und Quellen.
4. Bilanz: Was stimmt, was nicht stimmt, was strittig bleibt.
5. „So liest man diese Seite richtig“ (Methode und Grenzen).
6. Alle Quellen.
7. Fußzeile mit Datum, Urheberangabe und dem Hinweis auf diese Vorlage.

## Von der Behauptung zur Frage

Ausgangspunkt ist meist ein Gespräch, eine Nacherzählung oder eine Anekdote, die der Auftraggeber mitliefert. Dieses Material ist Hintergrund und kommt auf der Seite nicht vor: keine Zitate daraus und auf keinen Fall Namen oder persönliche Daten, auch dann nicht, wenn der Auftraggeber versehentlich Vertrauliches geteilt hat. Kurz: kein Hinweis darauf, dass das Material existiert oder geteilt wurde.

**Behauptungen verallgemeinern.** Formuliere jede Aussage so, wie sie irgendjemand sagen könnte, in einem Satz und in Anführungszeichen: „Am Ende wird alles wegbesteuert.“ Erfinde keine Behauptung, nur um sie zu widerlegen. Wenn niemand etwas behauptet hat, bekommt der Abschnitt keinen Behauptungs-Block.

**In prüfbare Teile zerlegen.** Jeder Teil muss sich durch eine Zahl, einen Gesetzestext oder eine amtliche Auskunft entscheiden lassen. Die Art der Aussage bestimmt, was du suchst:

| Art der Aussage | Beispiel | Was sie entscheidet |
|---|---|---|
| Trend | „immer mehr“, „immer schlimmer“ | die längste verfügbare Zeitreihe mit gleicher Definition |
| Vergleich | „anderswo ist es besser“ | dieselbe Kennzahl für beide Seiten, gleiche Abgrenzung |
| Regel | „man bekommt nichts heraus“ | der Wortlaut des Gesetzes |
| Größenordnung | „das kostet ein Vermögen“ | eine nachvollziehbare Rechnung mit offenen Annahmen |
| Ursache | „das liegt an …“ | meist nichts. Sag dann, dass die Daten die Ursache nicht zeigen |

**Die Überschrift ist die offene Frage.** Zum Beispiel „Wird die Stadt immer gefährlicher?“ oder „Zahlen Selbständige drauf?“ Sie nimmt die Behauptung ernst und nimmt das Ergebnis nicht vorweg.

**Das Urteil ist ein Wort und entsteht nach der Recherche.** Nein. Ja. Jein. Teils. Wenn das Ergebnis gemischt ist, sag das, statt eine Seite zu wählen.

**Die Abschnittsüberschrift nennt den Befund, nicht das Thema.** „Es gibt fast 900.000 Selbständige weniger als 2012“ statt „Entwicklung der Selbständigkeit“.

**Suche in jeder Behauptung den wahren Kern.** Prüfe zuerst, was für die Behauptung spricht. Die Bilanz hat drei Teile: Stimmt, Stimmt nicht, Was strittig bleibt.

**Prüfe unabhängig von der Sicht des Auftraggebers.** Auch er hat eine Sicht auf die Sache. Die Seite dient beiden Seiten nur, wenn sie auch dort standhält, wo das Ergebnis ihm widerspricht. Zeigen alle Befunde in eine Richtung, such gezielt nach dem Gegenbeleg.

**Trenne Statistik und Einzelfall.** Persönliche Erfahrung lässt sich mit Durchschnitten weder belegen noch widerlegen. Die Seite beschreibt Regeln und Durchschnitte und sagt das an einer Stelle ausdrücklich. Wo es zu einer Erfahrung keine Zahlen gibt, steht das unter „Was keine Statistik erfasst“.

## Recherche

**Reihenfolge der Quellen.** Geh so nah wie möglich an den Ursprung:

1. Gesetzestexte (gesetze-im-internet.de), Verordnungen.
2. Amtliche Statistik: Statistisches Bundesamt, Eurostat, Bundesbank, EZB, Ministerien, Polizeiliche Kriminalstatistik, Statistische Jahrbücher der Städte.
3. Parlamentsdokumente: Drucksachen mit Antworten der Regierung (dserver.bundestag.de, Bürgerschaftsdokumente).
4. Berichte der zuständigen Stelle selbst (Rentenversicherung, Krankenkassen, Polizei).
5. Forschungsinstitute (DIW, IAB, OECD).
6. Presse nur für Ereignisse und als Fundstelle. Anbieter und Vermittler nur mit dem Hinweis, dass die Angabe von einem Anbieter stammt.

**Hol die Daten, nicht die Zusammenfassung.** Lade die Reihe über die Schnittstelle oder aus dem PDF und rechne selbst. Brauchbar sind unter anderem die JSON-Schnittstelle von Eurostat, die Datenschnittstelle der EZB, die Statistikbank Dänemarks und die PDF-Jahrbücher der Städte (mit `pdftotext -layout`).

**Jede Zahl bekommt einen Link.** Der Link führt möglichst tief, also auf die Tabelle, den Paragrafen oder das PDF. Zahlen, für die du keine verlinkbare Quelle findest, kommen nicht auf die Seite.

**Lies den Gesetzestext selbst.** Zitiere den Paragrafen, nicht einen Ratgeber über ihn. Werte, die sich jährlich ändern (Beitragssätze, Grenzen, Zinssätze), schlägst du für das laufende Jahr nach.

**Nimm die längste Reihe und nenne Brüche.** Wenn die Erhebung umgestellt wurde, steht das als Notiz unter dem Diagramm.

**Prüfe gegen eine zweite Quelle.** Wo zwei Stellen dieselbe Zahl veröffentlichen, vergleiche sie und nenne Abweichungen.

**Sag, was du nicht selbst gesehen hast.** „Zitiert nach Drucksache …“, wenn du den Originalbericht nicht gelesen hast. „Das habe ich nicht eigens geprüft“, wenn es so ist.

**Bei strittigen politischen Fragen beide Lesarten.** Such für jede Seite getrennt. Stell beide mit ihren Belegen dar und gib kein eigenes Urteil ab. Sag, wo die Daten enden.

**Zitate sparsam.** Höchstens ein kurzes wörtliches Zitat je Quelle, unter 15 Wörtern, mit Quelle darunter. Alles andere in eigenen Worten.

**Keine Zugangssperren umgehen.** Wenn eine Seite den Abruf verweigert, gib dich nicht als Browser aus und nimm keinen Spiegel. Verlinke die Quelle, wenn sie im Browser erreichbar ist, und sag, dass du den Link nicht prüfen konntest.

**Linkprüfung am Schluss.** Ruf jeden Link einmal ab. 200 ist gut. 403 von Seiten, die automatische Abrufe sperren, ist in Ordnung und wird dem Auftraggeber genannt. Bei 404 ersetzt du den Link oder streichst die Aussage.

## Rechnen

- Jede Rechnung läuft im Code, auch Prozentwerte und Summen. Die Ergebnisse liegen als JSON vor und werden in die Seite eingebettet. Text und Diagramm lesen dieselben Zahlen.
- Das Bauskript prüft die wichtigsten Zahlen mit `assert`, damit ein Tippfehler in den Daten den Bau abbricht.
- Modellrechnungen heißen so. Alle Annahmen stehen aufklappbar darunter, ebenso, was die Rechnung weglässt.
- Bei Steuer-, Renten- und Rechtsthemen steht der Satz, dass die Seite keine Beratung ist.
- Runde im Fließtext („rund 37.700 Euro“) und zeig die genaue Zahl in der Tabelle.

## Schreiben

- Deutsch, kurze Sätze, die Zahl nach vorn. Ein Gedanke je Absatz.
- Fachwörter einmal erklären oder vermeiden. Abkürzungen im Fließtext ausschreiben.
- Zahlen deutsch formatiert: Tausenderpunkt, Dezimalkomma, geschütztes Leerzeichen vor `%` und vor `€` in Kacheln (`&nbsp;`).
- Zeiträume als „1997 bis 2025“.
- Keine Ausrufezeichen, keine rhetorischen Fragen im Text, keine Wertungen wie „dramatisch“ oder „lediglich“.
- Diagrammtitel sagen, was gezeigt wird. Der Untertitel nennt Einheit, Abgrenzung und Zeitraum. Der Befund steht in der Abschnittsüberschrift, nicht im Diagrammtitel.
- Einschränkungen stehen dort, wo sie gelten: als Notiz unter dem Diagramm oder im aufklappbaren Teil.
- Sätze, die du nicht belegen kannst, streichst du. Das gilt auch für plausible Sätze über „die Praxis“.

## Gestaltung

Die Idee ist ein dunkles Aktenblatt: Behauptung in Bernstein, Befund in Weiß, darunter das Diagramm, darunter aufklappbar die Zahlen mit Quelle. Einspaltig, höchstens 1000 Pixel breit.

### Farben

| Variable | Wert | Verwendung |
|---|---|---|
| `--bg` | `#0f1318` | Seitenhintergrund |
| `--surface` | `#171b21` | Karten, Kacheln, Kernsatz |
| `--raise` | `#1e242c` | gedrückter Umschalter |
| `--line` | `#2a313a` | Rahmen, Gitterlinien, Tabellenlinien |
| `--ink` | `#e9edf2` | Text, Werte |
| `--muted` | `#9ba5b2` | Nebentext, Achsen, Legenden |
| `--claim` | `#f0b44c` | nur Behauptungen und der Rand des Kernsatzes |
| `--blue` | `#338ced` | Hauptreihe, Gegenstand der Seite, Urteil |
| `--orange` | `#e76624` | Vergleichsreihe, Warnung |
| `--aqua` | `#00a888` | dritte Reihe, günstige Entwicklung |
| ohne Variable | `#7f8b99` | Kontext, Summen, „die anderen“ |
| Links | `#7db6f5`, beim Überfahren `#a9cff9` | |
| Hinweisfenster | `#0b0e12` | Hintergrund der Tooltips |

Farbe folgt der Sache, nicht der Reihenfolge: Der Gegenstand der Seite ist auf allen Diagrammen blau, der Vergleich orange, alles Übrige grau. Bernstein kommt in Diagrammen nicht vor. Text trägt nie die Reihenfarbe, ein kleines farbiges Quadrat daneben stellt die Zuordnung her.

### Schrift

| Familie | Schnitte | Verwendung |
|---|---|---|
| IBM Plex Sans Condensed | 500, 600, 700 | Überschriften, Urteil, Kernsatz, Zitate |
| IBM Plex Sans | 400, 500, 600 | Fließtext, Beschriftungen |
| IBM Plex Mono | 400, 500 | alle Zahlen, Dachzeile, Tabellenzellen |

Die Dateien stammen aus den npm-Paketen `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-sans-condensed` und `@fontsource/ibm-plex-mono` (jeweils `files/…-latin-<Gewicht>-normal.woff2`) und liegen im selben Ordner wie `index.html`. Die Lizenz (SIL Open Font License 1.1) liegt als Textdatei daneben.

Größen: Fließtext 16/1,6. Überschrift `clamp(38px,7vw,68px)` in 700. Abschnittsüberschrift `clamp(26px,4.4vw,38px)` in 600. Zwischenüberschrift 20 in 600. Kachelwert 34 Mono. Dachzeile 13 Mono in Großbuchstaben. Absätze höchstens 66 Zeichen breit.

### Bausteine

| Baustein | Klasse | Hinweis |
|---|---|---|
| Kopf | `header.top.wrap` mit `.eyebrow`, `h1`, `.verdict` (`.no` und `p`), `p.lead90`, `ul.nav` | |
| Kacheln | `.tiles` mit `.tile` (`.k` Bezeichnung, `.v` Wert, `.d` Einordnung, Link) | Pfeile über `.gd` (sinkt, gut), `.gu` (steigt, gut), `.bu` (steigt, schlecht) am `b` |
| Abschnitt | `section.sec.wrap#id` | 56 Pixel Abstand nach oben |
| Behauptung | `.claim` mit `.tag` („Behauptung“) und `.said` | |
| Diagrammkarte | `.card` mit `.card-head` (`.card-title`, `.card-sub`), `.legend`, `.chart`, `p.note` | |
| Balken | `.hb` mit `.row` | waagerecht, Wert rechts neben dem Balken |
| Aufklappbar | `details.more` mit `summary` und `.in` | darin `.tblwrap table` und `ul.src` |
| Zitat | `blockquote` mit `p` und `footer` | |
| Bilanzkarten | `.honest.two` (orange Kante), `.honest.good.two` (aqua Kante) | je `div` mit `h3` und `p` |
| Listen | `ul.meth` | fetter Auftakt je Punkt |
| Textvergleich | `.vs` mit `.r` | drei Spalten, auf dem Telefon untereinander |
| Fußzeile | `footer.end.wrap` | |

Zahlentabellen laufen einzeilig und scrollen in `.tblwrap`. Tabellen mit Sätzen in den Zellen nehmen `.vs`, sonst werden sie auf dem Telefon abgeschnitten.

### Diagramme

Die Diagramme sind selbst gezeichnetes SVG ohne Bibliothek (Anhang C).

- Breite gleich Containerbreite, Höhe 310 Pixel, unter 520 Pixel Breite 250.
- Gitterlinien waagerecht in `#2a313a`, keine senkrechten. Achsenbeschriftung 12 Pixel in `--muted`.
- Linien 2 Pixel, runde Enden. Am rechten Ende ein Punkt und der letzte Wert in Mono. Überlappen sich Endwerte, verschiebst du sie mit `dy`.
- Legende über dem Diagramm, sobald es mehr als eine Reihe gibt.
- Beim Überfahren eine senkrechte Hilfslinie und ein Hinweisfenster mit allen Werten des Jahres.
- Balken 14 Pixel hoch, rechts mit 4 Pixel abgerundet, Wert in Mono rechts daneben. Der Gegenstand der Seite ist blau, die übrigen grau.
- Eine y-Achse je Diagramm. Zwei Größen mit verschiedenen Maßstäben bekommen zwei Diagramme.
- Die y-Achse beginnt bei null, außer bei Kursen und Indizes, und dann steht das im Untertitel.
- Jedes Diagramm hat `role="img"` und ein `aria-label`. Die Zahlen stehen zusätzlich als Tabelle im aufklappbaren Teil.
- Bei Größenänderung des Fensters wird neu gezeichnet, ebenso nach dem Laden der Schriften.

## Bauen

Arbeitsordner mit getrennten Teilen, die ein Skript zusammensetzt:

| Datei | Inhalt |
|---|---|
| `_head.html` | Dokumentkopf mit Titel und allen Stilblöcken (Anhang A und B) |
| `_body.html` | der Text der Seite als HTML, ohne Daten |
| `_helpers.js` | Diagramm-Funktionen (Anhang C) |
| `_page.js` | die Aufrufe für diese Seite: welche Diagramme, Legenden und Tabellen |
| `data.json` | alle Zahlen |
| `build.py` | prüft Kernzahlen, setzt `index.html` zusammen, hängt den Hinweis auf die Vorlage an die Fußzeile, kopiert die Schriften |

Die Daten stehen als ein JSON-Objekt im Skript am Ende der Seite. Texte im HTML enthalten nur die Zahlen, die auch im JSON stehen.

## Prüfen

Vor der Auslieferung, jedes Mal:

1. **Rendern** mit dem Skript aus Anhang E bei 1100 und 400 Pixel Breite. Erwartet: keine JavaScript-Fehler, keine Anfragen nach außen, Schriften geladen, `scrollWidth` gleich der Fensterbreite.
2. **Ansehen.** Jeden Bildschirmfoto-Abschnitt öffnen. Achte auf abgeschnittene Tabellen, überlappende Endwerte, umbrechende Einzelwörter, leere Diagramme.
3. **Links prüfen** wie oben beschrieben.
4. **Text gegen Daten.** Jede Zahl im Fließtext mit dem JSON vergleichen.
5. **Text gegen Quellen.** Jeden Satz lesen und fragen: Steht das so in der Quelle? Typische Fehler sind Superlative („höchster Wert seit …“), verallgemeinerte Einzelbefunde und Sätze über übliche Praxis ohne Beleg.
6. **Vertraulichkeit.** Suche im fertigen HTML nach Namen, persönlichen Daten und Wendungen aus dem Ausgangsmaterial. Nichts davon darf vorkommen, auch nicht in Kommentaren, Dateinamen oder Metadaten.

## Ausliefern

- Die Seite veröffentlichen oder als Datei übergeben, dazu ein Zip mit `index.html`, den acht Schriftdateien und der Lizenz für den eigenen Server.
- In der Antwort an den Auftraggeber: das Urteil, die drei bis fünf wichtigsten Zahlen, was die Behauptungen stützt, was ihnen widerspricht, die Einschränkungen und die Links, die sich nicht prüfen ließen. Das gilt auch, wenn das Ergebnis seiner Sicht widerspricht.
- Dachzeile und Fußzeile nennen Stand und Urheber, zum Beispiel: „Recherche, Auswertung, Texte und Umsetzung: [Modell], ein KI-Modell von [Anbieter], auf Anfrage. Fehler sind trotz Prüfung möglich, im Zweifel gilt die Quelle.“ Der Auftraggeber wird nur genannt, wenn er das ausdrücklich möchte.
- Die Fußzeile endet immer mit dem Hinweis auf die Vorlage: „Gebaut mit der Vorlage faktencheck-onepager“, verlinkt auf `https://github.com/gizmo64k/faktencheck-onepager`. `build.py` hängt ihn automatisch an. Wer die Seite ohne das Skript baut, setzt ihn von Hand.

## Kurzliste

- [ ] Überschrift ist eine Frage, Urteil ist ein Wort
- [ ] Jede Behauptung allgemein formuliert, nichts aus dem Ausgangsmaterial, keine Namen oder persönlichen Daten
- [ ] Zu jeder Behauptung geprüft, was für sie spricht
- [ ] Jede Zahl verlinkt, Gesetzestexte selbst gelesen
- [ ] Alle Rechnungen im Code, Annahmen offen
- [ ] Strittiges als strittig, beide Lesarten belegt
- [ ] Keine Farbe außerhalb der Tabelle, Bernstein nur für Behauptungen
- [ ] 400 Pixel ohne waagerechtes Scrollen, keine Anfragen nach außen
- [ ] Bildschirmfotos angesehen, Links geprüft
- [ ] Stand und Urheber in Dachzeile und Fußzeile, Hinweis auf die Vorlage am Ende der Fußzeile

---

## Anhang A: Grundlayout und Schriften (CSS, vollständig)

```css
/* Schriften liegen im selben Ordner wie diese Datei. IBM Plex, SIL Open Font License 1.1 */
@font-face{font-family:"IBM Plex Sans";font-style:normal;font-weight:400;font-display:swap;src:url("ibm-plex-sans-latin-400-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Sans";font-style:normal;font-weight:500;font-display:swap;src:url("ibm-plex-sans-latin-500-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Sans";font-style:normal;font-weight:600;font-display:swap;src:url("ibm-plex-sans-latin-600-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Sans Condensed";font-style:normal;font-weight:500;font-display:swap;src:url("ibm-plex-sans-condensed-latin-500-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Sans Condensed";font-style:normal;font-weight:600;font-display:swap;src:url("ibm-plex-sans-condensed-latin-600-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Sans Condensed";font-style:normal;font-weight:700;font-display:swap;src:url("ibm-plex-sans-condensed-latin-700-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Mono";font-style:normal;font-weight:400;font-display:swap;src:url("ibm-plex-mono-latin-400-normal.woff2") format("woff2")}
@font-face{font-family:"IBM Plex Mono";font-style:normal;font-weight:500;font-display:swap;src:url("ibm-plex-mono-latin-500-normal.woff2") format("woff2")}

/* Plan: ein dunkles Aktenblatt. Behauptung (bernstein) -> Befund (weiss) -> Diagramm -> aufklappbare Zahlen mit Quelle. Einspaltig, max. 1000px. */
:root{color-scheme:dark;--bg:#0f1318;--surface:#171b21;--raise:#1e242c;--line:#2a313a;--ink:#e9edf2;--muted:#9ba5b2;--claim:#f0b44c;--blue:#338ced;--orange:#e76624;--aqua:#00a888;
--display:"IBM Plex Sans Condensed","Arial Narrow",Arial,sans-serif;--body:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 var(--body);-webkit-text-size-adjust:100%}
a{color:#7db6f5;text-underline-offset:2px}a:hover{color:#a9cff9}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid var(--blue);outline-offset:2px;border-radius:3px}
.wrap{max-width:1000px;margin:0 auto;padding:0 20px}
h1,h2,h3{font-family:var(--display);text-wrap:balance;margin:0;line-height:1.12}
p{margin:0 0 14px;max-width:66ch}
.num{font-family:var(--mono);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
```

## Anhang B: Bausteine (CSS, vollständig)

```css
.top{padding-top:44px;padding-bottom:8px}
.eyebrow{font:500 13px/1.3 var(--mono);color:var(--muted);letter-spacing:.04em;text-transform:uppercase;margin-bottom:14px}
.top h1{font-size:clamp(38px,7vw,68px);font-weight:700;letter-spacing:-.01em}
.verdict{display:flex;gap:18px;align-items:flex-start;margin-top:22px}
.verdict .no{font:700 clamp(38px,7vw,68px)/1 var(--display);color:var(--blue)}
.verdict p{font-size:18px;line-height:1.55;margin:4px 0 0}
.lead90{margin:22px 0 0;padding:14px 18px;border-left:3px solid var(--claim);background:var(--surface);border-radius:0 10px 10px 0;font:600 clamp(19px,2.6vw,24px)/1.35 var(--display);max-width:none}
.lead90 a{display:inline-block;font:400 15px/1.4 var(--body);margin-left:4px}
.nav{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0 0;padding:0;list-style:none}
.nav a{display:block;padding:6px 12px;border:1px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;font-size:14px;background:var(--surface)}
.nav a:hover{border-color:var(--blue)}

.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-top:30px}
.tile{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 18px;display:flex;flex-direction:column;gap:4px}
.tile .k{font-size:14px;color:var(--muted)}
.tile .v{font:500 34px/1.1 var(--mono);font-variant-numeric:tabular-nums}
.tile .d{font-size:14px;color:var(--muted)}
.tile .d b{color:var(--ink);font-weight:600}
.tile a{font-size:13px;margin-top:4px}
.down::before{content:"▼ ";font-size:10px;color:var(--aqua)}
.up::before{content:"▲ ";font-size:10px;color:var(--orange)}

.sec{padding-top:56px}
.claim{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin-bottom:8px}
.claim .tag{font:500 12px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#14100a;background:var(--claim);padding:4px 7px;border-radius:3px}
.claim .said{font-style:italic;color:var(--claim);font-size:18px}
.sec h2{font-size:clamp(26px,4.4vw,38px);font-weight:600;margin-bottom:14px}
.sec h3{font-size:20px;font-weight:600;margin:22px 0 8px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px 16px 10px;margin:18px 0 12px}
.card-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap;margin-bottom:6px}
.card-title{font:600 16px/1.3 var(--body)}
.card-sub{font-size:13px;color:var(--muted)}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:7px;overflow:hidden}
.seg button{font:500 13px/1 var(--body);color:var(--muted);background:transparent;border:0;padding:8px 11px;cursor:pointer}
.seg button[aria-pressed="true"]{background:var(--raise);color:var(--ink)}
.legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;color:var(--muted);margin:4px 0 2px}
.legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.chart{position:relative;width:100%;min-width:0}
.chart svg{display:block;width:100%;height:auto;overflow:visible}
.chart text{font-family:var(--body);fill:var(--muted);font-size:12px}
.chart text.val{fill:var(--ink);font-family:var(--mono);font-size:12px}
.tip{position:absolute;pointer-events:none;background:#0b0e12;border:1px solid var(--line);border-radius:7px;padding:8px 10px;font-size:13px;line-height:1.45;white-space:nowrap;opacity:0;z-index:2;box-shadow:0 6px 18px rgba(0,0,0,.45)}
.tip b{font-family:var(--mono);font-weight:500}
.tip i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}
.note{font-size:13px;color:var(--muted);margin:6px 0 0;max-width:none}
details.more{border:1px solid var(--line);border-radius:10px;margin:0 0 6px;background:transparent}
details.more>summary{cursor:pointer;padding:11px 14px;font-weight:500;font-size:15px;list-style:none;display:flex;align-items:center;gap:8px}
details.more>summary::-webkit-details-marker{display:none}
details.more>summary::before{content:"+";font:500 18px/1 var(--mono);color:var(--blue);width:14px}
details.more[open]>summary::before{content:"−"}
details.more .in{padding:2px 14px 14px}
.tblwrap{overflow-x:auto;margin:6px 0 12px}
table{border-collapse:collapse;font-size:13px;min-width:100%}
th,td{padding:5px 10px;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap}
th:first-child,td:first-child{text-align:left}
th{color:var(--muted);font-weight:500}
td{font-family:var(--mono);font-variant-numeric:tabular-nums}
.src{font-size:14px;margin:0;padding-left:18px}
.src li{margin:4px 0}
blockquote{margin:20px 0;padding:2px 0 2px 16px;border-left:3px solid var(--blue);max-width:62ch}
blockquote p{font:500 21px/1.35 var(--display);margin:0 0 6px}
blockquote footer{font-size:13px;color:var(--muted)}

.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:16px 0}
.fact{border-left:2px solid var(--line);padding:2px 0 2px 12px}
.fact b{display:block;font:500 24px/1.2 var(--mono)}
.fact span{font-size:14px;color:var(--muted)}

.chg{display:grid;gap:7px;margin:8px 0 4px}
.chg .row{display:grid;grid-template-columns:minmax(96px,150px) 1fr minmax(118px,auto);gap:10px;align-items:center;font-size:14px}
.chg .trk{position:relative;height:16px}
.chg .trk i{position:absolute;top:0;bottom:0;width:1px;background:var(--muted);opacity:.6}
.chg .trk b{position:absolute;top:1px;bottom:1px;border-radius:0 4px 4px 0}
.chg .trk b.neg{border-radius:4px 0 0 4px}
.chg .v{font-family:var(--mono);font-variant-numeric:tabular-nums;font-size:13px;text-align:right;white-space:nowrap}
.chg .v em{font-style:normal;color:var(--muted)}
@media (max-width:520px){.chg .row{grid-template-columns:92px 1fr;row-gap:0}.chg .v{grid-column:2;text-align:left}}

.cmp{display:grid;gap:12px;margin:10px 0 4px}
.cmp .row{display:grid;grid-template-columns:minmax(120px,210px) 1fr;gap:4px 12px;align-items:center;font-size:14px}
.cmp .bars{display:grid;gap:2px}
.cmp .ln{display:grid;grid-template-columns:38px 1fr;align-items:center;gap:6px;font:400 12px/1 var(--mono);color:var(--muted)}
.cmp .ln div{position:relative;height:12px}
.cmp .ln b{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0;min-width:2px}
.cmp .ln span{position:absolute;top:0;line-height:12px;padding-left:6px;color:var(--ink);white-space:nowrap}
.cmp .nm b{display:block;font:500 13px/1.3 var(--mono);color:var(--muted)}
@media (max-width:520px){.cmp .row{grid-template-columns:1fr}}

.honest{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:18px 0}
.honest>div{background:var(--surface);border:1px solid var(--line);border-top:3px solid var(--orange);border-radius:10px;padding:14px 16px}
.honest h3{margin:0 0 6px;font-size:19px}
.honest p{font-size:15px;margin:0;max-width:none}
.honest.alt>div{border-top-color:var(--aqua)}

.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:22px 32px;margin-top:8px}
.bar{display:flex;height:22px;gap:2px;margin:10px 0 6px}
.bar span{display:block;height:100%}
.bar span:first-child{border-radius:4px 0 0 4px}.bar span:last-child{border-radius:0 4px 4px 0}
.feel{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}
.feel li{display:grid;grid-template-columns:64px 1fr;gap:10px;align-items:baseline;font-size:15px}
.feel b{font:500 18px/1 var(--mono);text-align:right}

.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:16px 0}
.two>div{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px}
.two h3{margin:0 0 6px;font-size:19px}
.two ul{margin:0;padding-left:18px;font-size:15px}
.two li{margin:6px 0}

.meth{font-size:15px;padding-left:18px;margin:8px 0}
.meth li{margin:7px 0;max-width:70ch}
.yrs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px 14px;list-style:none;padding:0;margin:8px 0 18px;font-size:14px}
.yrs b{font-family:var(--mono);font-weight:500;color:var(--muted);margin-right:6px}
footer.end{margin-top:56px;border-top:1px solid var(--line);padding-top:22px;padding-bottom:60px;color:var(--muted);font-size:13px}

.gd::before{content:"▼ ";font-size:10px;color:var(--aqua)}
.gu::before{content:"▲ ";font-size:10px;color:var(--aqua)}
.bu::before{content:"▲ ";font-size:10px;color:var(--orange)}
.verdict .no{white-space:nowrap}
.honest.good>div{border-top-color:var(--aqua)}
```

Ergänzungen für Balken, Textvergleich und zweispaltige Bilanzkarten:

```css
.hb{display:grid;gap:7px;margin:10px 0 4px}
.hb .row{display:grid;grid-template-columns:minmax(118px,250px) 1fr;gap:10px;align-items:center;font-size:14px}
.hb .tr{position:relative;height:14px}
.hb .tr b{position:absolute;left:0;top:0;bottom:0;border-radius:0 4px 4px 0;min-width:2px}
.hb .tr span{position:absolute;top:0;padding-left:6px;font:400 12px/14px var(--mono);color:var(--ink);white-space:nowrap}
.verdict .no{white-space:nowrap}
.honest.two{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:700px){.honest.two{grid-template-columns:1fr}.hb .row{grid-template-columns:1fr;gap:2px}}
td.l,th.l{text-align:left}
.vs{margin:14px 0 8px;border-top:1px solid var(--line)}
.vs .r{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,4fr) minmax(0,4fr);gap:20px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14.5px;line-height:1.5}
.vs .r.h{color:var(--muted);font-size:12.5px;padding:8px 0}
.vs .r:not(.h)>div:first-child{font-weight:600}
.vs .l{display:none;color:var(--muted);font-size:12px}
@media (max-width:700px){.vs .r{grid-template-columns:1fr;gap:5px}.vs .r.h{display:none}.vs .l{display:block}}
```

## Anhang C: Diagramm-Funktionen (JavaScript)

Grundfunktionen, Liniendiagramm mit Umschalter, Stapeldiagramm, Legende und Tabelle:

```js
var C={blue:'#338ced',orange:'#e76624',aqua:'#00a888',grid:'#2a313a',ink:'#e9edf2',muted:'#9ba5b2',surface:'#171b21'};
var NS='http://www.w3.org/2000/svg';
function fmt(n){return n.toLocaleString('de-DE');}
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function txt(p,x,y,s,a){var t=el('text',Object.assign({x:x,y:y},a||{}),p);t.textContent=s;return t;}
function nice(max){var p=Math.pow(10,Math.floor(Math.log10(max))),m=max/p,s=m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10;var top=s*p,step=top/(s===2.5?5:s===1?5:s===2?4:5);while(top-step>=max)top-=step;return{top:top,step:step};}
function axisFmt(v,top){if(top>=10000)return (v/1000).toLocaleString('de-DE')+' Tsd.';return fmt(v);}
function tipFor(host){var t=host.querySelector('.tip');if(!t){t=document.createElement('div');t.className='tip';host.appendChild(t);}return t;}
function showTip(host,t,px,py,build){t.textContent='';build(t);t.style.opacity=1;var w=t.offsetWidth,h=t.offsetHeight,W=host.clientWidth;var x=px+12;if(x+w>W)x=px-w-12;if(x<0)x=0;var yy=py-h-10;if(yy<0)yy=py+14;t.style.left=x+'px';t.style.top=yy+'px';}
function tipRow(t,color,name,val){var r=document.createElement('div');if(color){var i=document.createElement('i');i.style.background=color;r.appendChild(i);}r.appendChild(document.createTextNode(name+' '));var b=document.createElement('b');b.textContent=val;r.appendChild(b);t.appendChild(r);}
function tipHead(t,s){var h=document.createElement('div');h.style.color=C.muted;h.textContent=s;t.appendChild(h);}

function lineChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?44:52,r:W<520?50:62,t:22,b:26};
 var years=cfg.years,n=years.length,iw=W-m.l-m.r,ih=H-m.t-m.b;
 var max=0;cfg.series.forEach(function(s){s.v.forEach(function(v){if(v>max)max=v;});});
 var nc=nice(max),top=nc.top;
 var X=function(i){return m.l+iw*i/(n-1);},Yv=function(v){return m.t+ih*(1-v/top);};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 if(cfg.band){var a=years.indexOf(2020),b=years.indexOf(2022);if(a>=0){var x0=X(a-.5),x1=X(b+.5);el('rect',{x:x0,y:m.t,width:x1-x0,height:ih,fill:'#ffffff',opacity:.045},svg);txt(svg,(x0+x1)/2,m.t-7,'Pandemie',{'text-anchor':'middle','font-size':11});}}
 for(var v=0;v<=top+1e-9;v+=nc.step){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:C.grid,'stroke-width':1},svg);txt(svg,m.l-8,yy+4,axisFmt(v,top),{'text-anchor':'end'});}
 var stepX=W<520?8:4;years.forEach(function(y,i){if(n<15?(W>=520||i%2===0||i===n-1):(y-2001)%stepX===0){txt(svg,X(i),H-7,String(y),{'text-anchor':'middle'});}});
 if(cfg.breaks)cfg.breaks.forEach(function(by){var i=years.indexOf(by);if(i<0)return;var x=X(i-.5);el('line',{x1:x,x2:x,y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:.55},svg);txt(svg,x+4,m.t+12,'Zensus',{'font-size':11});});
 cfg.series.forEach(function(s){
  var d='';s.v.forEach(function(v,i){d+=(i?'L':'M')+X(i).toFixed(1)+' '+Yv(v).toFixed(1);});
  if(cfg.series.length===1){el('path',{d:d+'L'+X(n-1)+' '+Yv(0)+'L'+X(0)+' '+Yv(0)+'Z',fill:s.color,opacity:.1},svg);}
  el('path',{d:d,fill:'none',stroke:s.color,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
  el('circle',{cx:X(n-1),cy:Yv(s.v[n-1]),r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);
  txt(svg,X(n-1)+9,Yv(s.v[n-1])+4,fmt(s.v[n-1]),{'class':'val'});
  if(cfg.series.length===1){txt(svg,X(0)+6,Yv(s.v[0])-8,fmt(s.v[0]),{'class':'val'});
   (cfg.marks||[]).forEach(function(my){var i=years.indexOf(my);el('circle',{cx:X(i),cy:Yv(s.v[i]),r:3.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);txt(svg,X(i),Yv(s.v[i])+(cfg.marksBelow&&cfg.marksBelow.indexOf(my)>=0?18:-9),fmt(s.v[i]),{'class':'val','text-anchor':'middle'});});}
 });
 var cross=el('line',{y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:0},svg);
 var dots=cfg.series.map(function(s){return el('circle',{r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2,opacity:0},svg);});
 var hit=el('rect',{x:m.l-10,y:m.t,width:iw+20,height:ih+m.b,fill:'transparent'},svg);hit.style.cursor='crosshair';
 var tip=tipFor(host);
 function move(ev){var r=svg.getBoundingClientRect(),sx=W/r.width,px=(ev.clientX-r.left)*sx;var i=Math.round((px-m.l)/iw*(n-1));i=Math.max(0,Math.min(n-1,i));
  cross.setAttribute('x1',X(i));cross.setAttribute('x2',X(i));cross.setAttribute('opacity',.7);
  cfg.series.forEach(function(s,k){dots[k].setAttribute('cx',X(i));dots[k].setAttribute('cy',Yv(s.v[i]));dots[k].setAttribute('opacity',1);});
  showTip(host,tip,X(i)/sx,Yv(Math.max.apply(null,cfg.series.map(function(s){return s.v[i];})))/sx,function(t){tipHead(t,String(years[i]));cfg.series.forEach(function(s){tipRow(t,cfg.series.length>1?s.color:null,s.name,fmt(s.v[i]));});});}
 function leave(){cross.setAttribute('opacity',0);dots.forEach(function(d){d.setAttribute('opacity',0);});tip.style.opacity=0;}
 hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',leave);
}

function stackChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?40:48,r:12,t:24,b:26};
 var n=cfg.cats.length,iw=W-m.l-m.r,ih=H-m.t-m.b,band=iw/n,bw=Math.min(24,Math.max(5,band*.62));
 var tot=cfg.cats.map(function(_,i){return cfg.series.reduce(function(a,s){return a+s.v[i];},0);});
 var nc=nice(Math.max.apply(null,tot)),top=nc.top,Yv=function(v){return m.t+ih*(1-v/top);};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 for(var v=0;v<=top+1e-9;v+=nc.step){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:C.grid,'stroke-width':1},svg);txt(svg,m.l-8,yy+4,axisFmt(v,top),{'text-anchor':'end'});}
 var tip=tipFor(host),groups=[];
 cfg.cats.forEach(function(c,i){
  var cx=m.l+band*(i+.5),x=cx-bw/2,base=0,g=el('g',{},svg);groups.push(g);
  cfg.series.forEach(function(s,k){var y1=Yv(base),y0=Yv(base+s.v[i]),last=k===cfg.series.length-1,h=y1-y0-(last?0:2);if(h<1)h=1;var yTop=y1-h,r=last?Math.min(4,bw/2,h):0;
   var d='M'+x+' '+y1+'V'+(yTop+r)+(r?'Q'+x+' '+yTop+' '+(x+r)+' '+yTop:'')+'H'+(x+bw-r)+(r?'Q'+(x+bw)+' '+yTop+' '+(x+bw)+' '+(yTop+r):'')+'V'+y1+'Z';
   el('path',{d:d,fill:s.color},g);base+=s.v[i];});
  var lab=cfg.label==='all'||(cfg.label||[]).indexOf(c)>=0;
  if(lab&&(cfg.label!=='all'||band>=42||i===0||i===n-1||i%2===0))txt(svg,cx,Yv(tot[i])-6,fmt(tot[i]),{'class':'val','text-anchor':'middle'});
  var every=n>12?(W<520?8:4):(band<34?2:1);
  if(n>12?((c-2001)%every===0):(i%every===0||i===n-1))txt(svg,cx,H-7,String(c),{'text-anchor':'middle'});
  var hit=el('rect',{x:m.l+band*i,y:m.t,width:band,height:ih+m.b,fill:'transparent'},svg);
  function on(){groups.forEach(function(o,j){o.setAttribute('opacity',j===i?1:.45);});var r=svg.getBoundingClientRect(),sx=W/r.width;
   showTip(host,tip,cx/sx,Yv(tot[i])/sx,function(t){tipHead(t,String(c));cfg.series.slice().reverse().forEach(function(s){tipRow(t,s.color,s.name,fmt(s.v[i]));});tipRow(t,null,'Zusammen',fmt(tot[i]));});}
  hit.addEventListener('pointerenter',on);hit.addEventListener('pointerdown',on);
  hit.addEventListener('pointerleave',function(){groups.forEach(function(o){o.setAttribute('opacity',1);});tip.style.opacity=0;});
 });
}
function legend(id,series){var h=document.getElementById(id);h.textContent='';series.forEach(function(s){var sp=document.createElement('span'),i=document.createElement('i');i.style.background=s.color;sp.appendChild(i);sp.appendChild(document.createTextNode(s.name));h.appendChild(sp);});}
function table(id,head,rows){var t=document.getElementById(id);t.textContent='';var tr=document.createElement('tr');head.forEach(function(hh){var th=document.createElement('th');th.textContent=hh;tr.appendChild(th);});var th0=document.createElement('thead');th0.appendChild(tr);t.appendChild(th0);var tb=document.createElement('tbody');rows.forEach(function(r){var row=document.createElement('tr');r.forEach(function(c){var td=document.createElement('td');td.textContent=typeof c==='number'?c.toLocaleString('de-DE'):c;row.appendChild(td);});tb.appendChild(row);});t.appendChild(tb);}
```

Allgemeines Zeitreihen-Diagramm. Aufruf: `tsChart(id, {x, series:[{name,color,v,dy}], scale:{min,top,step}, tick, head, fmt, unit, vline, aria})`:

```js
function tsChart(id,cfg){
 var host=document.getElementById(id);var old=host.querySelector('svg');if(old)old.remove();
 var W=Math.max(280,host.clientWidth),H=W<520?250:310,m={l:W<520?36:44,r:W<520?46:58,t:22,b:26};
 var xs=cfg.x,n=xs.length,iw=W-m.l-m.r,ih=H-m.t-m.b,fv=cfg.fmt||fmt;
 var lo=cfg.scale.min,top=cfg.scale.top,stp=cfg.scale.step;
 var X=function(i){return m.l+iw*i/(n-1);},Yv=function(v){return m.t+ih*(1-(v-lo)/(top-lo));};
 var svg=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':cfg.aria||''},null);host.insertBefore(svg,host.firstChild);
 for(var v=lo;v<=top+1e-9;v+=stp){var yy=Yv(v);el('line',{x1:m.l,x2:W-m.r,y1:yy,y2:yy,stroke:Math.abs(v)<1e-9&&lo<0?C.muted:C.grid,'stroke-width':1,opacity:Math.abs(v)<1e-9&&lo<0?.6:1},svg);txt(svg,m.l-8,yy+4,fmt(v),{'text-anchor':'end'});}
 xs.forEach(function(x,i){var t=cfg.tick(x,i,W);if(t)txt(svg,X(i),H-7,t,{'text-anchor':'middle'});});
 if(cfg.vline){var vi=xs.indexOf(cfg.vline.x);if(vi>=0){var vx=X(vi-.5);el('line',{x1:vx,x2:vx,y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:.6},svg);txt(svg,vx+5,m.t+12,cfg.vline.label,{'font-size':11});txt(svg,vx-5,m.t+12,cfg.vline.before,{'font-size':11,'text-anchor':'end'});}}
 cfg.series.forEach(function(s){
  var dd='';s.v.forEach(function(v,i){dd+=(i?'L':'M')+X(i).toFixed(1)+' '+Yv(v).toFixed(1);});
  el('path',{d:dd,fill:'none',stroke:s.color,'stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'},svg);
  el('circle',{cx:X(n-1),cy:Yv(s.v[n-1]),r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2},svg);
  txt(svg,X(n-1)+9,Yv(s.v[n-1])+4+(s.dy||0),fv(s.v[n-1]),{'class':'val'});
 });
 var cross=el('line',{y1:m.t,y2:m.t+ih,stroke:C.muted,'stroke-width':1,opacity:0},svg);
 var dots=cfg.series.map(function(s){return el('circle',{r:4.5,fill:s.color,stroke:C.surface,'stroke-width':2,opacity:0},svg);});
 var hit=el('rect',{x:m.l-10,y:m.t,width:iw+20,height:ih+m.b,fill:'transparent'},svg);hit.style.cursor='crosshair';
 var tip=tipFor(host);
 function move(ev){var r=svg.getBoundingClientRect(),sx=W/r.width,px=(ev.clientX-r.left)*sx;var i=Math.round((px-m.l)/iw*(n-1));i=Math.max(0,Math.min(n-1,i));
  cross.setAttribute('x1',X(i));cross.setAttribute('x2',X(i));cross.setAttribute('opacity',.7);
  cfg.series.forEach(function(s,k){dots[k].setAttribute('cx',X(i));dots[k].setAttribute('cy',Yv(s.v[i]));dots[k].setAttribute('opacity',1);});
  showTip(host,tip,X(i)/sx,Yv(Math.max.apply(null,cfg.series.map(function(s){return s.v[i];})))/sx,function(t){tipHead(t,cfg.head?cfg.head(xs[i]):String(xs[i]));cfg.series.forEach(function(s){tipRow(t,cfg.series.length>1?s.color:null,s.name,fv(s.v[i])+(cfg.unit||''));});});}
 function leave(){cross.setAttribute('opacity',0);dots.forEach(function(d){d.setAttribute('opacity',0);});tip.style.opacity=0;}
 hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',leave);
}
```

Waagerechte Balken. Aufruf: `hbars(id, [[Name, Wert, Farbkürzel], …], Beschriftungsfunktion, Anteil der Breite in Prozent)`:

```js
var GREY='#7f8b99',COL={b:C.blue,o:C.orange,g:GREY,a:C.aqua};
function f1(v){return v.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1});}
function f2(v){return v.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});}
function yTick(st0,stW,stN){return function(y,i,W){var s=W<520?stN:stW;return (y-st0)%s===0?String(y):null;};}
function hbars(id,rows,lab,share){var h=document.getElementById(id),mx=0;rows.forEach(function(r){mx=Math.max(mx,r[1]);});
 rows.forEach(function(r){var row=document.createElement('div');row.className='row';var nm=document.createElement('div');nm.textContent=r[0];row.appendChild(nm);var tr=document.createElement('div');tr.className='tr';var b=document.createElement('b'),w=r[1]/mx*(share||74);b.style.width=w+'%';b.style.background=COL[r[2]];tr.appendChild(b);var s=document.createElement('span');s.style.left=w+'%';s.textContent=lab(r[1]);tr.appendChild(s);row.appendChild(tr);h.appendChild(row);});}
```

## Anhang D: Seitengerüst

```html
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Die Frage der Seite?</title>
<style>/* Anhang A */</style>
</head>
<body>
<style>/* Anhang B */</style>

<header class="top wrap">
  <div class="eyebrow">Thema · Ort · Zeitraum · Stand TT.MM.JJJJ · Auswertung: [Modell]</div>
  <h1>Die Frage der Seite?</h1>
  <div class="verdict">
    <div class="no">Teils.</div>
    <p>Drei bis fünf Sätze: was stimmt, was nicht, woran es liegt.</p>
  </div>
  <p class="lead90">Der eine Satz mit der wichtigsten Zahl. <a href="#abschnitt">Zur Rechnung</a></p>
  <ul class="nav" aria-label="Abschnitte">
    <li><a href="#abschnitt">Kurzname</a></li>
  </ul>
</header>

<section class="wrap" aria-label="Kennzahlen">
  <div class="tiles">
    <div class="tile"><span class="k">Bezeichnung, Jahr</span><span class="v">3,4 Mio.</span><span class="d"><b>−21&nbsp;%</b> seit 2012</span><a href="#abschnitt">zum Verlauf</a></div>
  </div>
</section>

<section class="sec wrap" id="abschnitt">
  <div class="claim"><span class="tag">Behauptung</span><span class="said">„Die Behauptung in einem Satz.“</span></div>
  <h2>Der Befund als Aussage mit Zahl</h2>
  <p>Ein bis drei Absätze.</p>
  <div class="card">
    <div class="card-head"><div><div class="card-title">Was das Diagramm zeigt</div><div class="card-sub">Einheit, Abgrenzung, Zeitraum</div></div></div>
    <div class="legend" id="lg-1"></div>
    <div class="chart" id="ch-1"></div>
    <p class="note">Hinweis auf Brüche oder Einschränkungen.</p>
  </div>
  <details class="more"><summary>Jahreswerte und Quellen</summary><div class="in">
    <div class="tblwrap"><table id="tb-1"></table></div>
    <ul class="src"><li>Stelle, <a href="https://…" target="_blank" rel="noopener">Titel der Quelle</a></li></ul>
    <p class="note">Wie gerechnet wurde.</p>
  </div></details>
</section>

<section class="sec wrap" id="bilanz">
  <h2>Bilanz</h2>
  <div class="honest two"><div><h3>Stimmt: …</h3><p>…</p></div></div>
  <div class="honest good two"><div><h3>Stimmt nicht: „…“</h3><p>…</p></div></div>
  <h3>Was strittig bleibt</h3>
  <ul class="meth"><li><b>Stichwort.</b> …</li></ul>
</section>

<section class="sec wrap" id="methode"><h2>So liest man diese Seite richtig</h2><ul class="meth"><li><b>Stichwort.</b> …</li></ul></section>
<section class="sec wrap" id="quellen"><h2>Alle Quellen</h2><ul class="src"><li>…</li></ul></section>

<footer class="end wrap">Zusammengestellt am … aus den oben verlinkten Quellen. … Urheberangabe.<br><br>Gebaut mit der Vorlage <a href="https://github.com/gizmo64k/faktencheck-onepager" target="_blank" rel="noopener">faktencheck-onepager</a>.</footer>

<script>
(function(){
var DT={/* data.json */};
/* Anhang C */
function draw(){ /* tsChart(…) */ }
/* legend(…); hbars(…); table(…); */
draw();
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(draw,120);});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
})();
</script>
</body>
</html>
```

## Anhang E: Prüfskript (Python, Playwright)

Liegt im Paket als `template/check.py`. Aufruf: `python3 check.py pfad/zur/index.html abschnitt1 abschnitt2`.

```python
"""Rendert die Seite bei 1100 und 400 Pixel Breite und meldet Fehler.

Aufruf: python3 check.py pfad/zur/index.html [abschnitts-id ...]
Die Abschnitts-IDs werden zusätzlich in der Telefon-Ansicht fotografiert.
Mit der Umgebungsvariable CHROME lässt sich ein vorhandener Browser angeben.
"""
import asyncio
import os
import sys

from playwright.async_api import async_playwright

page_path = os.path.abspath(sys.argv[1])
sections = sys.argv[2:]
url = "file://" + page_path
shots = os.path.join(os.path.dirname(page_path), "..", "shots")
os.makedirs(shots, exist_ok=True)


async def main():
    async with async_playwright() as p:
        kw = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROME"):
            kw["executable_path"] = os.environ["CHROME"]
        browser = await p.chromium.launch(**kw)
        errors, requests = [], []

        desk = await browser.new_page(viewport={"width": 1100, "height": 900})
        desk.on("pageerror", lambda e: errors.append(str(e)))
        desk.on("console", lambda m: errors.append("console: " + m.text) if m.type == "error" else None)
        desk.on("request", lambda r: requests.append(r.url))
        await desk.goto(url, wait_until="load")
        await desk.wait_for_timeout(900)
        height = await desk.evaluate("document.documentElement.scrollHeight")
        width = await desk.evaluate("document.documentElement.scrollWidth")
        fonts = await desk.evaluate(
            "Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)"
        )
        for i in range(0, height // 1500 + 1):
            h = min(1500, height - i * 1500)
            if h <= 0:
                break
            await desk.screenshot(
                path=os.path.join(shots, f"desktop-{i}.png"),
                clip={"x": 0, "y": i * 1500, "width": 1100, "height": h},
                full_page=True,
            )

        phone = await browser.new_page(viewport={"width": 400, "height": 900})
        await phone.goto(url, wait_until="load")
        await phone.wait_for_timeout(700)
        phone_width = await phone.evaluate("document.documentElement.scrollWidth")
        for sec in sections:
            y = await phone.evaluate(
                f"document.getElementById('{sec}').getBoundingClientRect().top+window.scrollY"
            )
            await phone.screenshot(
                path=os.path.join(shots, f"telefon-{sec}.png"),
                clip={"x": 0, "y": y, "width": 400, "height": 1100},
                full_page=True,
            )
        await browser.close()

        external = [u for u in requests if not u.startswith("file:")]
        ok = not errors and not external and width == 1100 and phone_width == 400
        print("Höhe:", height)
        print("Breite Desktop:", width, "(erwartet 1100)")
        print("Breite Telefon:", phone_width, "(erwartet 400)")
        print("Geladene Schriften:", len(fonts))
        print("Anfragen nach außen:", external)
        print("Fehler:", errors[:5])
        print("ERGEBNIS:", "in Ordnung" if ok else "PRÜFEN")
        sys.exit(0 if ok else 1)


asyncio.run(main())
```

Linkprüfung in der Shell:

```sh
grep -o 'href="https\?://[^"]*"' index.html | sort -u | sed 's/href="//;s/"$//' | while read u; do
  c=000; for i in 1 2 3; do c=$(curl -s -L -m 25 -o /dev/null -w '%{http_code}' "$u"); [ "$c" != "000" ] && break; sleep 2; done
  echo "$c $u"
done
```
