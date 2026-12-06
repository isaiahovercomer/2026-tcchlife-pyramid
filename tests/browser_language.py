"""Run with a local server at PYRAMID_URL and Playwright installed."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.getenv('PYRAMID_URL', 'http://127.0.0.1:8391/')
shots = Path(os.getenv('PYRAMID_SHOTS', '/workspace/ui-polish-2026-12/shots/pyramid'))
shots.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for locale, expected in [('zh-TW','zh-Hant'), ('en-US','en'), ('ja-JP','en')]:
        context = browser.new_context(locale=locale, viewport={'width':390,'height':844})
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
        page.goto(url, wait_until='networkidle')
        page.wait_for_function("document.querySelector('#scope').options.length > 1")
        assert page.locator('html').get_attribute('lang') == expected
        assert page.locator('#birthModal h2').inner_text() == ('請輸入你的出生年' if expected == 'zh-Hant' else 'Enter your birth year')
        page.locator('#birthInput').fill('1800'); page.locator('#birthOk').click()
        assert page.locator('#birthErr').inner_text()
        page.locator('#birthInput').fill('1985'); page.locator('#birthOk').click()
        page.wait_for_timeout(500)
        if page.locator('.tour').count(): page.locator('.tour-btns button').first.click()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        rect = page.locator('#langSwitch').bounding_box()
        assert rect['width'] >= 44 and rect['height'] >= 44
        page.screenshot(path=str(shots / f'lang-{locale}-mobile.png'), full_page=True)
        if expected == 'en':
            def no_chinese():
                page.wait_for_timeout(80)
                text = page.locator('body').evaluate('''el => {let w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT), a=[]; while(w.nextNode()){let n=w.currentNode,p=n.parentElement;if(p && p.id!=='langSwitch' && p.getClientRects().length && getComputedStyle(p).visibility!=='hidden' && /[\\u3400-\\u9fff]/.test(n.textContent)) a.push(n.textContent.trim());}return a;}''')
                assert not text, text
            for i in range(page.locator('#scope option').count()):
                page.locator('#scope').select_option(index=i); no_chinese()
            for i in range(page.locator('#years button').count()):
                page.locator('#years button').nth(i).click(); no_chinese()
                for group in page.locator('[data-group]').all():
                    group.click(); no_chinese(); group.click()
            page.locator('[data-sim=child]').click(); no_chinese()
            for item in page.locator('details').all(): item.evaluate('(e) => e.open = true')
            no_chinese()
            page.locator('#btnTour').click(); page.wait_for_timeout(500)
            for i in range(10):
                no_chinese(); page.locator('.tour-btns button').last.click(); page.wait_for_timeout(450)
            page.locator('#btnCast').click(); page.wait_for_timeout(200); no_chinese()
            page.locator('#btnProjClose').click()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#langSwitch').click()
        page.reload(wait_until='networkidle')
        assert page.locator('html').get_attribute('lang') == ('en' if expected == 'zh-Hant' else 'zh-Hant')
        assert not errors, errors
        print(locale, 'PASS')
        context.close()
    page = browser.new_page(locale='en-US', viewport={'width':1280,'height':900})
    page.goto(url, wait_until='networkidle')
    page.screenshot(path=str(shots / 'lang-en-desktop.png'), full_page=True)
    browser.close()
