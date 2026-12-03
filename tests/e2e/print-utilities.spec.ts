import { normalizeUrl } from '@alma-oss/spirit-common/utilities/url';
import { getServerUrl, retryPageGoto, waitForPageLoad } from '../helpers';
import { expect, test } from '../helpers/fixtures';

test.describe('Print utilities and helpers', () => {
  test('should reveal Collapse with is-open-on-print and hide d-print-none triggers in print media', async ({
    page,
    pageRetries,
  }) => {
    await retryPageGoto(page, normalizeUrl(getServerUrl('web'), '/src/scss/components', 'Collapse'), {
      retries: pageRetries,
    });
    await waitForPageLoad(page);

    const openOnPrintCollapse = page.locator('#collapse-example-open-on-print');
    const printTrigger = page.locator('[data-spirit-target="collapse-example-open-on-print"]');
    const regularClosedCollapse = page.locator('.Collapse:not(.is-open):not(.is-open-on-print)').first();

    // Screen media: panel is hidden, trigger is visible, regular closed Collapse is hidden
    await expect(openOnPrintCollapse).toHaveCSS('display', 'none');
    await expect(openOnPrintCollapse).toHaveCSS('visibility', 'hidden');
    await expect(printTrigger).not.toHaveCSS('display', 'none');
    await expect(regularClosedCollapse).toHaveCSS('visibility', 'hidden');

    // Switch to print media
    await page.emulateMedia({ media: 'print' });

    await expect(openOnPrintCollapse).toHaveCSS('display', 'inline');
    await expect(openOnPrintCollapse).toHaveCSS('visibility', 'visible');
    await expect(printTrigger).toHaveCSS('display', 'none');
    await expect(regularClosedCollapse).toHaveCSS('visibility', 'hidden');
  });

  test('should expand text-truncate and text-truncate-multiline in print media', async ({ page, pageRetries }) => {
    await retryPageGoto(page, normalizeUrl(getServerUrl('web'), '/src/scss/helpers', 'text'), {
      retries: pageRetries,
    });
    await waitForPageLoad(page);

    const truncate = page.locator('.text-truncate').first();
    const truncateMultiline = page.locator('.text-truncate-multiline').first();

    // Screen media: both helpers clip overflowing text
    await expect(truncate).toHaveCSS('overflow', 'hidden');
    await expect(truncate).toHaveCSS('white-space', 'nowrap');
    await expect(truncate).toHaveCSS('text-overflow', 'ellipsis');

    await expect(truncateMultiline).toHaveCSS('overflow', 'hidden');
    await expect(truncateMultiline).toHaveCSS('text-overflow', 'ellipsis');

    // Switch to print media
    await page.emulateMedia({ media: 'print' });

    await expect(truncate).toHaveCSS('display', 'block');
    await expect(truncate).toHaveCSS('overflow', 'visible');
    await expect(truncate).toHaveCSS('white-space', 'normal');
    await expect(truncate).toHaveCSS('text-overflow', 'clip');

    await expect(truncateMultiline).toHaveCSS('display', 'block');
    await expect(truncateMultiline).toHaveCSS('overflow', 'visible');
    await expect(truncateMultiline).toHaveCSS('white-space', 'normal');
    await expect(truncateMultiline).toHaveCSS('text-overflow', 'clip');
    await expect(truncateMultiline).toHaveCSS('-webkit-line-clamp', 'none');
  });
});
