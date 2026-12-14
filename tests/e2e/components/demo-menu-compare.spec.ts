/* eslint-disable no-console -- we want to log when test fails */
import { normalizeUrl } from '@alma-oss/spirit-common/utilities/url';
import { formatPackageName, getServerUrl, hideFromVisualTests, waitForPageLoad, takeScreenshot, retryPageGoto } from '../../helpers';
import { test, type Page, expect } from '../../helpers/fixtures';

type TestConfig = {
  componentsDir: string;
  packageName: string;
  componentName: string;
};

const runMenuTests = async (page: Page, componentName: string): Promise<void> => {
  // open the menu, so the popover, the items, and the disabled item are captured
  await page.getByRole('button', { name: 'Show actions' }).first().click();

  await expect(page.getByRole('menu').first()).toBeVisible();

  await takeScreenshot(page, `${componentName}-open`);

  // close the menu with the escape key, focus returns to the trigger
  await page.keyboard.press('Escape');

  await expect(page.getByRole('menu').first()).not.toBeVisible();
};

const runComponentCompareTests = ({ componentsDir, packageName, componentName }: TestConfig): void => {
  if (!packageName) {
    return;
  }

  const formattedPackageName = formatPackageName(packageName);

  test.describe('Test opened Menu', () => {
    test(`Test ${componentName} component in ${formattedPackageName} package`, async ({ page, pageRetries }) => {
      try {
        const url = getServerUrl(packageName);
        await retryPageGoto(page, normalizeUrl(url, componentsDir, componentName), { retries: pageRetries });
        await waitForPageLoad(page);
        await hideFromVisualTests(page);
        await runMenuTests(page, componentName);
      } catch (error) {
        console.error(`Test for demo ${formattedPackageName} component ${componentName} failed. ${error}`);
        throw error;
      }
    });
  });
};

const componentName = 'Menu';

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
