"""Real-browser acceptance test for Chapter 5. Run from repository root:
python -m pip install playwright
python -m playwright install chromium
python tutorials/vibrations/chapter5.browser.test.py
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
    page.goto(base+"chapter5.html#V05-01")
    page.wait_for_function("document.querySelector('#number').textContent.includes('V05-01')")
    page.evaluate("localStorage.setItem('physics-usthb:vibrations:v01-01:mastered','yes');localStorage.setItem('physics-usthb:vibrations:v02-01:mastered','yes');localStorage.setItem('physics-usthb:vibrations:v03-01:mastered','yes');localStorage.setItem('physics-usthb:vibrations:v04-01:mastered','yes')")
    assert page.locator("#list a").count()==40
    page.locator("#filter").fill("absorber")
    assert 0 < page.locator("#list a:visible").count() < 40
    page.locator("#filter").fill("")
    for i in range(1,41):
        id_=f"V05-{i:02}"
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
        page.locator("#modeDetails").evaluate("(n)=>n.open=true")
        assert page.locator("#matrixReadout .result").count()==4
        assert page.locator("#modeGraph").is_visible()
        assert page.locator("#motionPanel").is_visible()
        page.locator("#motionDetails").evaluate("(n)=>n.open=true")
        page.locator("#frequencyDetails").evaluate("(n)=>n.open=true")
        assert page.locator("#phasorReadout .result").count()==2
        modes=["amp1","amp2","phase1","phase2","power","physical"]
        if i in (21,22,23,24,26,27,39):
            modes.append("ratio")
        for mode in modes:
            page.locator("#frequencyPlot").select_option(mode)
            check_layout(page,id_+" frequency "+mode)
        for choice in ("steady","rest"):
            page.locator("#initialMode").select_option(choice)
            check_layout(page,id_+" "+choice)
        for mode in ("q1","q2","v1","v2","phase1","phase2","energy","physicalEnergy","balance","compare"):
            page.locator("#motionPlot").select_option(mode)
            check_layout(page,id_+" "+mode)
        set_range(page,"#motionTime",300)
        assert page.locator("#motionReadout .result").count()==3
        page.locator("#motionTime").focus()
        page.keyboard.press("ArrowRight")
        assert int(page.locator("#motionTime").input_value())==301
        page.locator("#motionPlay").click()
        page.wait_for_function("Number(document.querySelector('#motionTime').value)>301")
        page.locator("#motionPlay").click()
        page.locator("#motionReset").click()
        assert page.locator("#motionTime").input_value()=="0"
        assert page.locator("#physicalMotion").is_visible()==(i not in (32,33))
        if i in (6,10,19,21,23,24,35,38,40):
            page.locator("#motionPanel").scroll_into_view_if_needed()
            page.screenshot(path=str(ARTIFACTS/f"{id_}-{width}.png"))
        check_layout(page,id_+" expanded")
    assert "40 of 40" in page.locator("#progress").inner_text()
    page.locator("#notes").fill("Private working note")
    page.evaluate("location.hash='problem'")
    assert page.locator("#number").inner_text().startswith("V05-40")
    assert page.locator("#notes").input_value()=="Private working note"
    page.once("dialog",lambda dialog: dialog.accept())
    page.locator("#clearProgress").click()
    assert page.locator("#progress").inner_text().startswith("0 of 40")
    assert page.locator("#notes").input_value()==""
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v01-01:mastered')")=="yes"
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v02-01:mastered')")=="yes"
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v03-01:mastered')")=="yes"
    assert page.evaluate("localStorage.getItem('physics-usthb:vibrations:v04-01:mastered')")=="yes"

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
            report.append({"viewport":f"{width}x{height}","exercises":40,"page_errors":len(errors)})
            context.close()
        browser.close()
        print(json.dumps(report,indent=2))
finally:
    server.shutdown()
    server.server_close()
