import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width":1280,"height":1800})
        try:
            await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
            await expect(page.get_by_role('button', name='Switch developer role', exact=True)).to_be_visible()
            await expect(page).to_have_url('http://localhost:8080/auth')
            await page.get_by_role('button', name='Explore as Marcus Vance', exact=True).click()
            await expect(page).to_have_url('http://localhost:8080/manifest')
            await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
            await expect(page.get_by_role('button', name='Run Full Experience Demo', exact=True)).to_be_enabled()
            await expect(page).to_have_url('http://localhost:8080/auth')
            assert await page.evaluate("Boolean(localStorage.getItem('pulseroute.demo-session.v1'))")
            print('PASS: fresh and returning main-site visits show entry without clearing the demo session')
            await page.reload(wait_until='domcontentloaded')
            await expect(page.get_by_role('button', name='Switch developer role', exact=True)).to_be_visible()
            await expect(page).to_have_url('http://localhost:8080/auth')
            await page.goto('http://localhost:8080/shift-start', wait_until='domcontentloaded')
            await expect(page.get_by_role('button', name='Start Shift & Load Manifest', exact=True)).to_be_enabled()
            await page.get_by_role('button', name='Start Shift & Load Manifest', exact=True).click()
            await expect(page).to_have_url('http://localhost:8080/manifest')
            print('PASS: entry reload stays on entry and pre-trip still starts a shift')
            await page.goto('http://localhost:8080/', wait_until='domcontentloaded')
            await expect(page.get_by_role('button', name='Switch developer role', exact=True)).to_be_visible()
            await page.get_by_role('button', name='Run Full Experience Demo', exact=True).click()
            await expect(page.get_by_role('button', name='Stop', exact=True)).to_be_visible()
            await expect(page).to_have_url('http://localhost:8080/manifest')
            await page.get_by_role('button', name='Stop', exact=True).click()
            print('PASS: returning visitor can still launch and stop the walkthrough')
        except Exception:
            print(await page.locator('body').aria_snapshot())
            await page.screenshot(path='/tmp/browser/entry-return/failure.png')
            raise
        await browser.close()

asyncio.run(main())
