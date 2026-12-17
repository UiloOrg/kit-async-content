import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('async-content：无主接口、延迟清理与即时加载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();

  const noAction = scope.locator('#cov-no-action .u-async-content');
  await expect(noAction).toHaveAttribute('data-state', 'success');
  await expect(noAction).toContainText('无主接口内容');

  const timed = scope.locator('#cov-timed .u-async-content');
  await expect(timed).toHaveAttribute('data-state', 'success', { timeout: 5000 });
  await expect(timed).toContainText('快速加载完成');

  const instant = scope.locator('#cov-instant .u-async-content');
  await expect(instant).toHaveAttribute('data-state', 'success', { timeout: 5000 });
  await expect(instant).toContainText('即时加载完成');

  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });
  expect(errors).toEqual([]);
});

test('async-content：错误、重试、块加载与缓存激活', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();

  const errorContent = scope.locator('#cov-error .u-async-content');
  await expect(errorContent).toHaveAttribute('data-state', 'error');
  await expect(errorContent).toContainText('加载失败');
  await expect(errorContent).toContainText('请求失败');
  await expect(scope.locator('#cov-error-events')).toHaveText('1');

  await scope.locator('#cov-probe').click();
  await expect(scope.locator('#cov-probe-root')).toContainText('u-async-content');
  await expect(scope.locator('#cov-probe-parts')).toHaveText('result,-,-');
  await expect(scope.locator('#cov-probe-status')).toHaveText('error');

  await errorContent.locator('.u-result__action-button').click();
  await expect(scope.locator('#cov-retry-events')).toHaveText('1');
  await expect(errorContent).toHaveAttribute('data-state', 'error');
  await expect(scope.locator('#cov-error-events')).toHaveText('2');

  const manual = scope.locator('#cov-manual .u-async-content');
  await expect(manual).toHaveAttribute('data-state', 'idle');
  await scope.locator('#cov-manual-start').click();
  await expect(manual).toHaveAttribute('data-state', 'loading');
  const loadingBlock = manual.locator('.u-loading-block');
  await expect(loadingBlock).toBeVisible();
  await expect(loadingBlock).toContainText('加载中');
  await captureStep(page, testInfo, '02-loading', {
    selector: '#cov-manual .u-loading-block',
  });
  await scope.locator('#cov-manual-finish').click();
  await expect(manual).toHaveAttribute('data-state', 'success');
  await expect(manual).toContainText('手动加载完成');

  const keepContent = scope.locator('#cov-keep .u-async-content');
  await expect(keepContent).toHaveAttribute('data-state', 'success');
  await expect(scope.locator('#cov-keep-loads')).toHaveText('1');
  await scope.locator('#cov-keep-toggle').click();
  await expect(scope.locator('#cov-keep-state')).toHaveText('off');
  await scope.locator('#cov-keep-toggle').click();
  await expect(scope.locator('#cov-keep-state')).toHaveText('on');
  await expect(scope.locator('#cov-keep-loads')).toHaveText('2', { timeout: 5000 });
  await expect(keepContent).toHaveAttribute('data-state', 'success');
  await captureStep(page, testInfo, '03-activated', { selector: '#coverage' });
  expect(errors).toEqual([]);
});
