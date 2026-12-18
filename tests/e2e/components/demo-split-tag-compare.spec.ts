/* eslint-disable no-console -- we want to log when test fails */
import { normalizeUrl } from '@alma-oss/spirit-common/utilities/url';
import {
  formatPackageName,
  getServerUrl,
  hideFromVisualTests,
  isolateSection,
  waitForPageLoad,
  takeScreenshot,
  retryPageGoto,
} from '../../helpers';
import { test, type Page, expect } from '../../helpers/fixtures';

type TestConfig = {
  componentsDir: string;
  packageName: string;
  componentName: string;
};

const runSplitTagTests = async (page: Page, componentName: string): Promise<void> => {
  const restoreSections = await isolateSection(page, 'split-tag-theme-default');

  try {
    // open the default-theme split tag dropdown popover on the on-brand surface
    const defaultThemeSplitTag = page.locator('#split-tag-theme-default');
    await defaultThemeSplitTag.getByRole('button', { name: 'Select distance, selected +5 km' }).click();

    await expect(defaultThemeSplitTag.getByRole('dialog', { name: 'Distance options' })).toBeVisible();

    await takeScreenshot(page, `${componentName}-open`);

    // close the dropdown with the escape key, focus returns to the trigger
    await page.keyboard.press('Escape');

    await expect(defaultThemeSplitTag.getByRole('dialog', { name: 'Distance options' })).not.toBeVisible();

    // open the themed split tag dropdown popover (theme-light-on-brand)
    const onBrandThemeSplitTag = page.locator('#split-tag-theme-on-brand');
    await onBrandThemeSplitTag.getByRole('button', { name: 'Select distance, selected +5 km' }).click();

    await expect(onBrandThemeSplitTag.getByRole('dialog', { name: 'Distance options' })).toBeVisible();

    await takeScreenshot(page, `${componentName}-themes-open`);

    await page.keyboard.press('Escape');

    await expect(onBrandThemeSplitTag.getByRole('dialog', { name: 'Distance options' })).not.toBeVisible();
  } finally {
    await restoreSections();
  }
};

const runComponentCompareTests = ({ componentsDir, packageName, componentName }: TestConfig): void => {
  if (!packageName) {
    return;
  }

  const formattedPackageName = formatPackageName(packageName);

  test.describe('Test opened UNSTABLE_SplitTag', () => {
    test(`should open and close themed ${componentName} popovers in the ${formattedPackageName} package`, async ({
      page,
      pageRetries,
    }) => {
      try {
        const url = getServerUrl(packageName);
        await retryPageGoto(page, normalizeUrl(url, componentsDir, componentName), { retries: pageRetries });
        await waitForPageLoad(page);
        await hideFromVisualTests(page);
        await runSplitTagTests(page, componentName);
      } catch (error) {
        console.error(`Test for demo ${formattedPackageName} component ${componentName} failed. ${error}`);
        throw error;
      }
    });
  });
};

const componentName = 'UNSTABLE_SplitTag';

const testConfigs: TestConfig[] = [
  {
    componentName,
    componentsDir: '/src/scss/components',
    packageName: 'web',
  },
  {
    componentName,
    componentsDir: '/src/components',
    packageName: 'web-react',
  },
];

testConfigs.forEach(runComponentCompareTests);
