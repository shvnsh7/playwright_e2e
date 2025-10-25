# Playwright E2E Test Suite

Small Playwright-based end-to-end test project for the Sauce Demo sample site.

## Requirements
- Node.js (14+)
- Internet access (tests run against https://www.saucedemo.com)

## Install
```sh
npm install
npx playwright install

## Run Tests
npx playwright test

## Run single file
npx playwright test tests/login.spec.js

Tests overview
Login tests: tests/login.spec.js — data-driven coverage of multiple credentials.
Inventory validation: tests/inventory.spec.js — verifies product names and prices.
Order flow: tests/order-success.spec.js — adds item to cart and completes checkout.

Project files
Project manifest: package.json
Last run summary: test-results/.last-run.json