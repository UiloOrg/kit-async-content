import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('async-content：示例渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await expect(page.getByText('内容加载完成')).toBeVisible();
  await expect(page.locator('.u-async-content')).toHaveAttribute('aria-busy', 'false');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
