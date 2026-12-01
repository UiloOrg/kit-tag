import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('tag：交互与关闭', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.locator('.u-tag.is-clickable').first().click();
  await expect(page.locator('.hint').first()).toBeVisible();
  await captureStep(page, testInfo, '02-clicked');

  await page.locator('.u-tag__close').first().click();
  await captureStep(page, testInfo, '03-closed');

  expect(errors).toEqual([]);
});
