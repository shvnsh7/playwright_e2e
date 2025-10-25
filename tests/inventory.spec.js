const { test, expect } = require('@playwright/test');

test('Verify all products are displayed with correct prices (with difference logging)', async ({ page }) => {
  // 1. Go to the site and log in
  await page.goto('https://www.saucedemo.com');
  console.log('In saucedemo site');

  console.log('🔐 Logging in as standard_user...');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  console.log('Login successful.');

  // 2. Verify successful login by checking URL
  await expect(page).toHaveURL(/inventory.html/);

  // 3. Collect product names and prices
  const productNames = await page.$$eval('.inventory_item_name', els => els.map(e => e.textContent.trim()));
  const productPrices = await page.$$eval('.inventory_item_price', els => els.map(e => e.textContent.trim()));

  // Combine into actual data array
  const actualProducts = productNames.map((name, i) => ({
    name,
    price: productPrices[i],
  }));

  // 4. Expected products (as of 2025)
  const expectedProducts = [
    { name: 'Sauce Labs Backpack', price: '$29.99' },
    { name: 'Sauce Labs Bike Light', price: '$9.99' },
    { name: 'Sauce Labs Bolt T-Shirt', price: '$15.99' },
    { name: 'Sauce Labs Fleece Jacket', price: '$49.99' },
    { name: 'Sauce Labs Onesie', price: '$7.99' },
    { name: 'Test.allTheThings() T-Shirt (Red)', price: '$15.99' },
  ];

  // 5. Compare and log differences
  console.log('\n🔍 Checking product list...');
  let hasDifferences = false;

  // Check for missing or mismatched products
  for (const expected of expectedProducts) {
    const found = actualProducts.find(p => p.name === expected.name);
    if (!found) {
      console.error(`❌ Missing product: ${expected.name}`);
      hasDifferences = true;
    } else if (found.price !== expected.price) {
      console.error(`⚠️ Price mismatch for "${expected.name}" — Expected: ${expected.price}, Found: ${found.price}`);
      hasDifferences = true;
    }
  }

  // Check for unexpected extra products
  for (const actual of actualProducts) {
    const exists = expectedProducts.find(p => p.name === actual.name);
    if (!exists) {
      console.error(`🆕 Extra unexpected product found: ${actual.name} (${actual.price})`);
      hasDifferences = true;
    }
  }

  // 6. Assert counts match
  await expect(productNames.length).toBe(expectedProducts.length);

  // 7. Final summary
  if (hasDifferences) {
    console.error('\n❌ Product verification failed! See above for differences.');
  } else {
    console.log('\n✅ All products and prices are correct!');
  }

  // 8. Assert to fail the test if differences exist
  expect(hasDifferences).toBeFalsy();
});
