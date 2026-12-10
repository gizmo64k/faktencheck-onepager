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
