"""Setzt die Seite zusammen: _head.html + _body.html + Daten + Skripte -> ../out/index.html"""
import glob
import json
import os
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "out")
FONTS = os.path.join(HERE, "..", "fonts")
VORLAGE_URL = "https://github.com/gizmo64k/faktencheck-onepager"
VORLAGE_HINWEIS = True


def read(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


data = json.loads(read("data.json"))

# Kernzahlen prüfen, damit ein Tippfehler in den Daten den Bau abbricht.
r = data["reihe"]
assert len(r["jahre"]) == len(r["beschwerden"]) == len(r["nachts"])
assert r["beschwerden"][-1] == 3720

head = read("_head.html").replace("{{TITEL}}", data["titel"])
body = read("_body.html")

# Hinweis auf die Vorlage ans Ende der Fußzeile. Mit VORLAGE_HINWEIS = False abschaltbar.
if VORLAGE_HINWEIS and VORLAGE_URL not in body:
    hinweis = (
        '<br><br>Gebaut mit der Vorlage <a href="' + VORLAGE_URL
        + '" target="_blank" rel="noopener">faktencheck-onepager</a>.'
    )
    assert body.count("</footer>") == 1, "Die Seite braucht genau eine Fußzeile (<footer>)."
    body = body.replace("</footer>", hinweis + "</footer>")
js = (
    "(function(){\nvar DT="
    + json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    + ";\n"
    + read("_helpers.js")
    + "\n"
    + read("_page.js")
    + "\n})();"
)
html = head + "\n" + body + "\n<script>\n" + js + "\n</script>\n</body>\n</html>\n"

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "index.html"), "w", encoding="utf-8") as f:
    f.write(html)
for path in glob.glob(os.path.join(FONTS, "*")):
    shutil.copy(path, OUT)
print("geschrieben:", os.path.normpath(os.path.join(OUT, "index.html")), len(html), "Zeichen")
