# Faktencheck-Onepager

Arbeitsanweisung und Vorlage für dunkle Faktencheck-Seiten: eine einzelne HTML-Datei mit Diagrammen, aufklappbaren Zahlen und Quellenlinks, ohne externe Abhängigkeiten.

![Beispielseite mit erfundenen Zahlen](docs/screenshot.png)

Die Anweisung beschreibt, wie aus einer Behauptung eine prüfbare Frage wird, wie recherchiert und gerechnet wird, wie die Seite aussieht und wie sie vor der Auslieferung geprüft wird. Sie ist für einen KI-Agenten geschrieben, lässt sich aber auch von Hand befolgen.

## Inhalt

| Pfad | Was es ist |
|---|---|
| `faktencheck-onepager.agent.md` | die Arbeitsanweisung, mit CSS, Diagramm-Funktionen, Seitengerüst und Prüfskript in den Anhängen |
| `template/_head.html` | Dokumentkopf mit allen Stilangaben |
| `template/_body.html` | Beispielseite als Gerüst |
| `template/_helpers.js` | Diagramm-Funktionen (SVG, ohne Bibliothek) |
| `template/_page.js` | die Aufrufe für die Beispielseite |
| `template/data.json` | Beispieldaten (frei erfunden) |
| `template/build.py` | setzt alles zu `out/index.html` zusammen und kopiert die Schriften |
| `template/check.py` | rendert die Seite und prüft Fehler, externe Anfragen und Breite |
| `fonts/` | IBM Plex als woff2 und die Schriftlizenz |
| `example/` | die gebaute Beispielseite |

## Benutzen

Mit einem Agenten: Gib ihm `faktencheck-onepager.agent.md` als Anweisung mit, zum Beispiel als Projektdatei oder im Auftrag, zusammen mit der Behauptung, die geprüft werden soll.

Von Hand:

```sh
cd template
python3 build.py            # schreibt ../out/index.html samt Schriften
pip install playwright && playwright install chromium
python3 check.py ../out/index.html abschnitt bilanz
```

Für eine echte Seite ersetzt du `_body.html`, `_page.js` und `data.json`. `_head.html` und `_helpers.js` bleiben in der Regel unverändert.

Die Zahlen in `data.json` und auf der Beispielseite sind erfunden und dienen nur dazu, die Bausteine zu zeigen.

`build.py` hängt ans Ende der Fußzeile jeder Seite den Hinweis „Gebaut mit der Vorlage faktencheck-onepager“ mit Link auf dieses Repository. Wer das nicht möchte, setzt in `build.py` `VORLAGE_HINWEIS = False`.

## Hinweis

Entstanden in Zusammenarbeit mit Claude (Anthropic). Benutzung auf eigene Gefahr. Seiten, die mit dieser Vorlage entstehen, sind keine Finanz-, Steuer- oder Rechtsberatung, und für ihre Inhalte ist verantwortlich, wer sie veröffentlicht.

## Lizenz

Anweisung und Code stehen unter der MIT-Lizenz, siehe `LICENSE`.

Die Schriften in `fonts/` und `example/` (IBM Plex) gehören nicht dazu. Sie stehen unter der SIL Open Font License 1.1, siehe `fonts/IBM-Plex-LICENSE-OFL.txt`.
