import { test, expect } from '@playwright/test';

test('Learing selectors', async ({ page }) => 
{
    //navigate to the webpage
    await page.goto('http://127.0.0.1:5500/ClickMe.html')

    //1 clicking by ID (Most prefered way of Locator)
    await page.locator('#clickButton').click()

    //await page.pause()

   //2 clicking by Class
    await page.locator('.button-style').click()

    //await page.pause()

    //3 clicking by Tag and Class
    await page.locator('button.button-style').click()

    //await page.pause()

    //4 clicking by Attribute Value
    await page.locator('[data-action="increment"]').click()

    //await page.pause()

    //5 clicking by Partial Attribute Value
    await page.locator('[role*="but"]').click()
   
    //await page.pause()

    //6 clicking by Text Content
    await page.locator('text=CLICK ME').click()

    //await page.pause()

    //7 clicking by Multiple selectors : Class & Text
    await page.locator('.button-style:text("CLICK ME")').click()

    //await page.pause()

    //8 clicking by Text Content 'Has Text' for case insensitive match
    await page.locator('button:has-text("CLICK me")').click()

    //await page.pause()

    //9 clicking by Multiple selectors : Attribute & Text
    await page.locator('[data-action="increment"]:text("CLICK ME")').click()

    //await page.pause()

 // Playwright Locators https://playwright.dev/docs/locators

    //10 clicking by 'get by Text'
    await (page.getByText('CLICK ME')).click();
    
    //await page.pause()

    //11 clicking by 'get by Role'
    await page.getByRole('button', { name: /click me/i }).click();
    
    await page.pause()

    // Assert the counter
    await expect(page.locator('#Counter')).toContainText('11')
    
    await page.pause()

})