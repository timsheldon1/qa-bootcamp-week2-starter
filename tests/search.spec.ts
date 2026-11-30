import { test, expect } from '@playwright/test';

test('search results contain the search term', async ({ page }) => {
  await page.goto('/');

  await page.locator('[data-test="search-query"]').fill('pliers');
  await page.locator('[data-test="search-submit"]').click();

  const productNames = page.locator('[data-test^="product-"] h5');

  await expect(productNames).toHaveCount(4);

  await expect(productNames).toContainText([
    /pliers/i,
    /pliers/i,
    /pliers/i,
    /pliers/i,
  ]);
});