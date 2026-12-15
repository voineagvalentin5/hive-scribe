"""Run real-browser checks against the isolated output only."""
import json, sys, threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

root = Path(sys.argv[1]).resolve()
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
def verify(browser, viewport):
    page = browser.new_page(viewport=viewport, is_mobile=viewport["width"] < 500, has_touch=viewport["width"] < 500)
    outside, errors = [], []
    page.on("request", lambda req: outside.append(req.url) if req.url.startswith(("http:", "https:")) and urlparse(req.url).netloc != urlparse(base).netloc else None)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto(base)
    expect(page.locator("#home h1")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    page.locator('a[href="#phonics"]').click()
    expect(page.locator("#exercise h2")).to_have_text("Make the word: sat")
    for letter in "sat":
        page.locator(".letters button").filter(has_text=letter).click()
    page.get_by_role("button", name="Check word").click()
    expect(page.locator("#status")).to_contain_text("Great job")
    expect(page.locator(".phonics-progress")).to_have_text("1 of 40 words practiced")
    page.get_by_role("button", name="Short i", exact=True).click()
    expect(page.locator("#exercise h2")).to_have_text("Make the word: sit")
    page.reload()
    expect(page.locator(".phonics-progress")).to_have_text("1 of 40 words practiced")
    page.locator("#phonics .back").click()
    expect(page.locator("#home h1")).to_be_visible()
    page.locator("#home details summary").click()
    page.locator("#progressImport").fill(json.dumps({"format":"codex-hive-scribelets-progress","version":1,"progress":{"band":"middle","done":{"creation":{"read":1}},"quiz":{"creation":3}}}))
    with page.expect_navigation():
        page.locator("#importProgress").click()
    expect(page.locator("#home h1")).to_be_visible()
    assert page.evaluate("JSON.parse(localStorage.getItem('hiveScribe.kids.v1')).done.creation.read") == 1
    page.locator('a[href="#kids"]').click()
    expect(page.locator(".k-card").first).to_be_visible()
    expect(page.locator(".kids")).to_have_attribute("data-band","middle")
    story_ids = page.evaluate("HSKids.stories.map(s=>s.id)")
    assert len(story_ids) >= 1
    for sid in story_ids:
        page.evaluate("(id)=>location.hash='#kids/'+id", sid)
        expect(page.locator(".k-acts")).to_be_visible()
        for activity, selector in [("read","#kPage"),("quiz","#kQuiz"),("song","#kLyrics"),("family",".k-family"),("lesson",".k-sheet")]:
            page.evaluate("([id,a])=>location.hash='#kids/'+id+'/'+a", [sid,activity])
            expect(page.locator(selector)).to_be_visible()
    page.evaluate("location.hash='#kids'")
    expect(page.locator(".k-card").first).to_be_visible()
    page.locator(".k-grown summary").click()
    page.locator("[data-export-progress]").click()
    exported = json.loads(page.locator("[data-progress-text]").input_value())
    assert exported["progress"]["done"]["creation"]["read"] == 1
    assert exported["progress"]["quiz"]["creation"] == 3
    page.evaluate("location.hash='#phonics'")
    expect(page.locator("#phonics")).to_be_visible()
    expect(page.locator(".kids")).to_be_hidden()
    page.go_back()
    expect(page.locator(".k-card").first).to_be_visible()
    page.go_forward()
    expect(page.locator("#phonics")).to_be_visible()
    page.evaluate("location.hash=''")
    expect(page.locator("#home")).to_be_visible()
    for lang in ("es","fr","en"):
        page.locator(f"[data-lang='{lang}']").click()
        page.locator('a[href="#kids"]').click()
        expect(page.locator(".k-card").first).to_be_visible()
        if lang != "en":
            page.wait_for_function("(l)=>!!HSKids.L10N?.[l]", arg=lang)
        page.evaluate("location.hash=''")
        expect(page.locator("#home")).to_be_visible()
    page.locator('a[href="#reading"]').click()
    expect(page.locator(".letter-hero")).to_have_text("A")
    page.locator("#readingExercise .letters").get_by_role("button",name="a",exact=True).click()
    expect(page.locator("#readingStatus")).to_contain_text("matches")
    page.get_by_role("button",name="Next letter",exact=True).click()
    expect(page.locator(".letter-hero")).to_have_text("B")
    page.get_by_role("button",name="Two letters, one sound",exact=True).click()
    expect(page.locator("#readingExercise h2")).to_have_text("Build: ship")
    for part in ("sh","i","p"):
        page.locator("#readingExercise .letters").get_by_role("button",name=part,exact=True).click()
    page.locator("#readingExercise").get_by_role("button",name="Check word").click()
    expect(page.locator("#readingStatus")).to_contain_text("built ship")
    page.locator("#reading .back").click()
    expect(page.locator("#dashLetters strong")).to_have_text("1 / 26")
    expect(page.locator("#dashWords strong")).to_have_text("1 / 40")
    expect(page.locator("#dashAdvanced strong")).to_have_text("1 / 16")
    assert page.evaluate("!navigator.serviceWorker || navigator.serviceWorker.controller === null")
    page.locator("#home details summary").click()
    page.get_by_role("button",name="Enable offline",exact=True).click()
    expect(page.locator("#offlineStatus")).to_contain_text("Offline core is ready",timeout=60000)
    page.wait_for_function("!!navigator.serviceWorker.controller",timeout=30000)
    page.context.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    expect(page.locator("#dashLetters strong")).to_have_text("1 / 26")
    page.locator('a[href="#phonics"]').click()
    expect(page.locator(".phonics-progress")).to_have_text("1 of 40 words practiced")
    page.evaluate("location.hash='#kids/creation/read'")
    expect(page.locator("#kPage")).to_be_visible()
    page.evaluate("location.hash=''")
    expect(page.locator("#home")).to_be_visible()
    page.locator('a[href="#reading"]').click()
    expect(page.locator(".letter-hero")).to_have_text("A")
    page.context.set_offline(False)
    assert not outside, outside
    assert not errors, errors
    assert page.evaluate("!!navigator.serviceWorker.controller")
    page.close()
    print(f"PASS {browser.browser_type.name} {viewport}: phonics, import/export, {len(story_ids)} stories x 5 routes, languages, navigation, alphabet, advanced reading, dashboard, offline reload, external requests")
try:
    with sync_playwright() as p:
        for engine in (p.chromium,p.webkit):
            browser=engine.launch()
            for viewport in ({"width":1280,"height":900},{"width":390,"height":844}):
                verify(browser,viewport)
            browser.close()
finally:
    server.shutdown()
