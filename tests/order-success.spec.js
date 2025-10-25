const { test, expect } = require('@playwright/test');

test('E-commerce order flow', async ({ page }) => {
  // 1. Go to dummy e-commerce site
  await page.goto('https://www.saucedemo.com'); // Using SauceDemo as dummy site

  // 2. Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Verify login successful by checking the product page
  await expect(page).toHaveURL(/inventory.html/);

  // 4. Add first item to cart
  await page.click('button[id^="add-to-cart"]'); // click first add-to-cart button

  // 5. Go to cart
  await page.click('.shopping_cart_link');

  // 6. Verify item is in cart
  await expect(page.locator('.cart_item')).toHaveCount(1);

  // 7. Checkout
  await page.click('#checkout');
  await page.fill('#first-name', 'John');
  await page.fill('#last-name', 'Doe');
  await page.fill('#postal-code', '12345');
  await page.click('#continue');

  // 8. Finish order
  await page.click('#finish');

  // 9. Verify order success
  await expect(page.locator('.complete-header')).toHaveText("Thank you for your order!");
});
