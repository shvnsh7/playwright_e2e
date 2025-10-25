const { test, expect } = require('@playwright/test');

test.describe('Login Tests - All username and password combinations', () => {
  // Define a list of all possible username and password combinations
  const testData = [
    { username: 'standard_user', password: 'secret_sauce', expectedResult: 'inventory.html', expectedMessage: '' }, // Valid combination
    { username: 'locked_out_user', password: 'secret_sauce', expectedResult: 'login.html', expectedMessage: 'Epic sadface: Sorry, this user has been locked out.' }, // Locked user
    { username: 'problem_user', password: 'secret_sauce', expectedResult: 'inventory.html', expectedMessage: '' }, // Valid combination
    { username: 'performance_glitch_user', password: 'secret_sauce', expectedResult: 'inventory.html', expectedMessage: '' }, // Valid combination
    { username: 'standard_user', password: 'wrong_password', expectedResult: 'login.html', expectedMessage: 'Epic sadface: Username and password do not match any user in this service' }, // Invalid password
    { username: 'wrong_user', password: 'secret_sauce', expectedResult: 'login.html', expectedMessage: 'Epic sadface: Username and password do not match any user in this service' }, // Invalid username
    { username: 'locked_out_user', password: 'wrong_password', expectedResult: 'login.html', expectedMessage: 'Epic sadface: Username and password do not match any user in this service' }, // Locked user with wrong password
  ];

  // Loop over each test case
  testData.forEach(({ username, password, expectedResult, expectedMessage }) => {
    test(`should handle login for user: ${username} with password: ${password}`, async ({ page }) => {
      // 1. Go to the login page
      await page.goto('https://www.saucedemo.com');

      // 2. Fill in the username and password
      await page.fill('#user-name', username);
      await page.fill('#password', password);

      // 3. Click the login button
      await page.click('#login-button');

      // 4. Check the result: if login is successful, it should navigate to the inventory page
      if (expectedResult === 'inventory.html') {
        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.title')).toBeVisible();
      } else {
        // If the login fails, we check the error message
        await expect(page.locator('.error-message-container')).toHaveText(expectedMessage);
      }
    });
  });
});
