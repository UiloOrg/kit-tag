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

  const clickable = page.locator('.u-tag.is-clickable');
  const hint = page.locator('.hint').first();
  await expect(clickable).toHaveCount(2);
  await expect(hint).toHaveText('已选择：品牌');
  await clickable.nth(1).focus();
  await expect(clickable.nth(1)).toBeFocused();
  await clickable.nth(1).press('Enter');
  await expect(hint).toHaveText('已选择：进行中');
  await clickable.nth(1).press('a');
  await expect(hint).toHaveText('已选择：进行中');
  await clickable.nth(0).press('Space');
  await expect(hint).toHaveText('已选择：品牌');
  const disabled = page.locator('.u-tag.is-disabled');
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await disabled.dispatchEvent('keydown', { key: 'Enter' });
  await expect(hint).toHaveText('已选择：品牌');
  await hint.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '04-keyboard', { selector: '.hint' });

  expect(errors).toEqual([]);
});
