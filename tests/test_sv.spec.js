import { test, expect } from '@playwright/test';

test('this test was created by SV using codegen', async ({ page }) => 
{
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.pause()
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: ' Login' }).click();
  await expect(page.getByText('You logged into a secure area')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Welcome to the Secure Area.' })).toBeVisible();
  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
  await page.getByRole('button', { name: ' Login' }).click();
  await page.close()
 // await page.pause()
});