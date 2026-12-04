"""Real-browser acceptance test for Chapter 3. Run from repository root:
python -m pip install playwright
python -m playwright install chromium
python tutorials/vibrations/chapter3.browser.test.py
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

def check_bank(page,width):
    page.goto(base+"chapter3.html#V03-01")
    page.wait_for_function("document.querySelector('#number').textContent.includes('V03-01')")
    page.evaluate("localStorage.setItem('physics-usthb:vibrations:v01-01:mastered','yes');localStorage.setItem('physics-usthb:vibrations:v02-01:mastered','yes')")
    assert page.locator("#list a").count()==50
    page.locator("#filter").fill("resonance")
    assert 0 < page.locator("#list a:visible").count() < 60
    page.locator("#filter").fill("")
    for i in range(1,51):
        id_=f"V03-{i:02}"
        page.evaluate("(id)=>location.hash=id",id_)
        page.wait_for_function("(id)=>document.querySelector('#number').textContent.startsWith(id)",arg=id_)
        page.locator("#reset").click()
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
        has_motion=page.evaluate("!!modelFor3(ex,p)")
        has_freq=page.evaluate("!!frequencyFor3(ex,p)")
        assert page.locator("#frequencyPanel").is_visible()==has_freq
        if has_freq:
            page.locator("#frequencyDetails").evaluate("(n)=>n.open=true")
            if page.locator("#frequencyPlot").is_visible():
                for mode in ("x","v","a","power","phase"):
                    page.locator("#frequencyPlot").select_option(mode)
                    check_layout(page,id_+" frequency "+mode)
        assert page.locator("#motionPanel").is_visible()==has_motion
        if has_motion:
            page.locator("#motionDetails").evaluate("(n)=>n.open=true")
            for mode in ("x","v","phase","energy"):
                page.locator("#motionPlot").select_option(mode)
                check_layout(page,id_+" "+mode)
            set_range(page,"#motionTime",300)
            assert page.locator("#motionReadout .result").count()>0
            page.locator("#motionTime").focus()
            page.keyboard.press("ArrowRight")
            assert int(page.locator("#motionTime").input_value())==301
            page.locator("#motionPlay").click()
            page.wait_for_function("Number(document.querySelector('#motionTime').value)>301")
            page.locator("#motionPlay").click()
            page.locator("#motionReset").click()
            assert page.locator("#motionTime").input_value()=="0"
            assert page.locator("#physicalMotion").is_visible()==(not page.locator("#physicalMotion").evaluate("(n)=>n.hasAttribute('hidden')"))
        if i in (7,8,23,28,39,44,50):
            page.locator("#motionPanel").scroll_into_view_if_needed()
            page.screenshot(path=str(ARTIFACTS/f"{id_}-{width}.png"))
        check_layout(page,id_+" expanded")
    assert "50 of 50" in page.locator("#progress").inner_text()
    page.locator("#notes").fill("Private working note")
    page.evaluate("location.hash='problem'")
    assert page.locator("#number").inner_text().startswith("V03-50")
    assert page.locator("#notes").input_value()=="Private working note"
    page.once("dialog",lambda dialog: dialog.accept())
    page.locator("#clearProgress").click()
    assert page.locator("#progress").inner_text().startswith("0 of 50")
    assert page.locator("#notes").input_value()==""
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v01-01:mastered')")=="yes"
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v02-01:mastered')")=="yes"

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
            check_bank(page,width)
            assert not errors,errors
            report.append({"viewport":f"{width}x{height}","exercises":50,"page_errors":len(errors)})
            context.close()
        browser.close()
        print(json.dumps(report,indent=2))
finally:
    server.shutdown()
    server.server_close()
