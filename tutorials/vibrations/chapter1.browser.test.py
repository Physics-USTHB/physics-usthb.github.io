"""Real-browser acceptance test for Chapter 1. Run from repository root:
python -m pip install playwright
python -m playwright install chromium
python tutorials/vibrations/chapter1.browser.test.py
Optional: set CHROMIUM_EXECUTABLE to an installed Chromium binary.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
ARTIFACTS = Path(os.getenv("VIBRATIONS_TEST_ARTIFACTS", "vibrations-test-artifacts"))
ARTIFACTS.mkdir(parents=True, exist_ok=True)

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/tutorials/vibrations/"

def check_layout(page, label):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), f"{label}: horizontal overflow"
    assert page.evaluate("""() => [...document.querySelectorAll('svg [points],svg [d],svg [cx],svg [cy],svg [transform]')].every(n=>[...n.attributes].every(a=>!(/NaN|Infinity/.test(a.value))))"""), f"{label}: invalid SVG geometry"

def set_range(page, selector, value):
    page.locator(selector).evaluate("(n,v)=>{n.value=String(v);n.dispatchEvent(new Event('input',{bubbles:true}))}", value)

def check_landing(page):
    page.goto(base)
    page.locator("#angleNow").wait_for()
    page.wait_for_function("document.querySelector('#angleNow').textContent !== ''")
    assert "220" in page.locator("#mastery").inner_text()
    page.locator("#rewind").click()
    assert page.locator("#time").input_value() == "0"
    set_range(page, "#time", 2)
    assert float(page.locator("#timeOut").inner_text()) == 2
    page.locator("#play").click()
    page.wait_for_function("Number(document.querySelector('#time').value)>2")
    page.locator("#play").click()
    page.locator("#variant").click()
    assert float(page.locator("#time").input_value()) == 0
    page.locator("#reset").click()
    assert page.locator("#angle").input_value() == "30"
    page.locator("#mass").focus()
    page.keyboard.press("ArrowRight")
    assert abs(float(page.locator("#mass").input_value())-.6)<1e-9
    page.locator("#reset").click()
    for k,v in {"dof":1,"x":.5,"y":-3**.5/2,"T":0,"acc":-4.905}.items():
        page.locator(f'[name="{k}"]').fill(str(v))
    page.locator('#answers button[type="submit"]').click()
    assert "5 of 5 correct" in page.locator("#feedback").inner_text()
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v01-01:mastered')") == "yes"
    check_layout(page,"V01-01")
    page.locator("#solution").evaluate("(n)=>n.open=true")
    check_layout(page,"V01-01 expanded")

def check_bank(page,width):
    page.goto(base+"chapter1.html#V01-02")
    page.wait_for_function("document.querySelector('#number').textContent.includes('V01-02')")
    assert page.locator("#list a").count()==30
    page.locator("#filter").fill("pulley")
    assert 0 < page.locator("#list a:visible").count() < 30
    page.locator("#filter").fill("")
    for i in range(2,31):
        id_=f"V01-{i:02}"
        page.evaluate("(id)=>location.hash=id",id_)
        page.wait_for_function("(id)=>document.querySelector('#number').textContent.startsWith(id)",arg=id_)
        page.locator("#reset").click()
        assert page.locator("#diagram").is_visible()
        expected=page.evaluate("ex.solve(p)")
        for j,v in enumerate(expected):
            page.locator(f"#answer-{j}").fill(str(v+1000000))
        page.locator('#answers button[type="submit"]').click()
        assert page.locator("#feedback").inner_text().startswith("0 of ")
        for j,v in enumerate(expected):
            page.locator(f"#answer-{j}").fill(format(v,".12g"))
        page.locator('#answers button[type="submit"]').click()
        assert page.locator("#feedback").inner_text().startswith(f"{len(expected)} of {len(expected)} correct")
        page.locator("#variant").click()
        assert page.locator("#fields input").evaluate_all("ns=>ns.every(n=>n.value==='')")
        page.locator("#reset").click()
        for endpoint in ("min","max"):
            page.locator("#params input").evaluate_all("(ns,k)=>ns.forEach(n=>{n.value=n[k];n.dispatchEvent(new Event('input',{bubbles:true}))})",endpoint)
            check_layout(page,id_+" "+endpoint)
        page.locator("#reset").click()
        page.locator("#solution").evaluate("(n)=>n.open=true")
        page.locator("#explore").evaluate("(n)=>n.open=true")
        page.locator("#quantity").select_option(str(len(expected)-1))
        check_layout(page,id_+" expanded")
        if i in (4,20,25):
            page.locator("#problem").scroll_into_view_if_needed()
            page.screenshot(path=str(ARTIFACTS/f"{id_}-{width}.png"))
    assert "30 of 30" in page.locator("#progress").inner_text()
    page.locator("#notes").fill("Private working note")
    page.evaluate("location.hash='problem'")
    assert page.locator("#number").inner_text().startswith("V01-30")
    assert page.locator("#notes").input_value()=="Private working note"
    # A fresh tab observes changes to completion flags without reloading.
    landing=page.context.new_page()
    landing.goto(base)
    landing.wait_for_function("document.querySelector('#mastery').textContent.startsWith('30 of')")
    page.once("dialog",lambda dialog: dialog.accept())
    page.locator("#clearProgress").click()
    landing.wait_for_function("document.querySelector('#mastery').textContent.startsWith('0 of')")
    landing.close()
    assert page.locator("#progress").inner_text().startswith("0 of 30")
    assert page.locator("#notes").input_value()==""

try:
    with sync_playwright() as pw:
        kwargs={"headless":True}
        if os.getenv("CHROMIUM_EXECUTABLE"):
            kwargs["executable_path"]=os.environ["CHROMIUM_EXECUTABLE"]
        browser=pw.chromium.launch(**kwargs)
        report=[]
        for width,height in ((1440,900),(390,844),(320,720)):
            context=browser.new_context(viewport={"width":width,"height":height},is_mobile=width<600,has_touch=width<600)
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda err:errors.append(str(err)))
            check_landing(page)
            check_bank(page,width)
            assert not errors,errors
            report.append({"viewport":f"{width}x{height}","exercises":30,"page_errors":len(errors)})
            context.close()
        browser.close()
        print(json.dumps(report,indent=2))
finally:
    server.shutdown()
    server.server_close()
