import { test, expect } from '@playwright/test';

test.describe.only("Learn Assertions", () => {
//Test Group 1
test('Verify web page behaviour @smoke', async ({ page })=> 
{
  await page.goto('https://the-internet.herokuapp.com/')

 // Assert 1: Verify URL is correct
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/')

  // await page.pause()

  //Assert 2: Verify Title = The Internet
  await expect(page).toHaveTitle('The Internet')

  await page.pause()

})
//Test Group 2
test('Continues with assertions @regression', async ({ page })=> 
{
  await page.goto('https://the-internet.herokuapp.com/')
    
  //Assert 3: Assert visibility
  await expect(page.locator('h1')).toBeVisible()

  // await page.pause()
  
  //Assert 4: Assert element to have text
  await expect(page.locator('h2')).toHaveText('Available Examples')

  // await page.pause()

   //Assert 5: Assert element to have text but partial
  await expect(page.locator('body')).toContainText('WYSIWYG')

  await page.pause()
})
//Test Group 3
test('Continues with assertions 3', async ({ page })=> 
{
   await page.goto('https://the-internet.herokuapp.com/')
    
  //Assert 6: Count
   await expect(page.locator('a')).toHaveCount(46)
  
  //Assert 7: Checkboxes
  await page.goto('https://the-internet.herokuapp.com/checkboxes')
  //await page.getByRole('a', { name: /Checkboxes/i }).click();
  // await page.pause()

  //wait times information
  /*
  await page.waitForTimeout(1000)
  await page.waitForLoadState('networkidle')

  let checkbox = await page.getByRole('checkbox').nth(0)
  await checkbox.waitFor()
  */

  await page.getByRole('checkbox').nth(0).check();
  await page.getByRole('checkbox').nth(1).uncheck();

  await expect(page.getByRole('checkbox').nth(0)).toBeChecked()
  await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked()
  
  await page.pause()
})
//Test Group 4
test('Continues with assertions 4', async ({ page })=> 
{
  await page.goto('https://the-internet.herokuapp.com/login')

  // await page.pause()
    
  //Assert 8: Fields have value
  await page.locator('#username').fill('tomsmith')
  await expect(page.locator('#username')).toHaveValue('tomsmith')
  
  //Assert 9: Element is enabled
  await expect(page.locator('button[type="submit"]')).toBeEnabled
  // await expect(page.locator('button[type="submit"]')).toBeDisabled
  await page.pause()
})
//Test Group 5
test('Continues with assertions 5', async ({ page })=> 
{
  await page.goto('https://the-internet.herokuapp.com/')
    
  //Assert 10: verify text storage in variable
  const headerText = await page.locator('h1').textContent()
  expect(headerText).toBe('Welcome to the-internet')

  await page.pause()
})
})