const { test, expect } = require('@playwright/test');

test('login, add iphone X to cart, and verify checkout page', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await expect(page).toHaveURL(/.*shop/);
  const iphoneCard = page.locator('.card:has-text("iphone X")');
  await expect(iphoneCard).toBeVisible();

  await iphoneCard.locator('button:has-text("Add")').click();

  const checkoutButton = page.locator('a.nav-link.btn.btn-primary');
  await expect(checkoutButton).toBeVisible();
  await expect(checkoutButton).toContainText('Checkout ( 1 )');

  await checkoutButton.click();

  const checkoutProductHeader = page.locator('h4:has-text("iphone X")');
  await expect(checkoutProductHeader).toBeVisible();
});
