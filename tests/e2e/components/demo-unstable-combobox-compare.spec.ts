/* eslint-disable no-console -- we want to log when test fails */
import { normalizeUrl } from '@alma-oss/spirit-common/utilities/url';
import {
  formatPackageName,
  getServerUrl,
  hideFromVisualTests,
  waitForPageLoad,
  takeScreenshot,
  retryPageGoto,
} from '../../helpers';
import { test, expect, type Page } from '../../helpers/fixtures';

type TestConfig = {
  componentsDir: string;
  packageName: string;
  componentName: string;
};

type ComboboxOpenTestConfig = {
  inputId: string;
  testName: string;
};

const INPUT_IDS = {
  web: {
    default: 'combobox-default-input',
    preselected: 'combobox-pre-input',
    searchResults: 'combobox-search-results-input',
    lastSearches: 'combobox-last-searches-input',
    tip: 'combobox-tip-input',
    locations: [
      'combobox-locations-default-input',
      'combobox-locations-on-brand-input',
      'combobox-locations-tertiary-input',
    ],
  },
  'web-react': {
    default: 'combobox-demo-combobox-default-input',
    preselected: 'combobox-demo-combobox-preselected-input',
    searchResults: 'combobox-demo-combobox-search-results-input',
    lastSearches: 'combobox-demo-combobox-last-searches-grid-input',
    tip: 'combobox-demo-combobox-custom-content-input',
    locations: [
      'combobox-demo-combobox-locations-default-input',
      'combobox-demo-combobox-locations-on-brand-input',
      'combobox-demo-combobox-locations-tertiary-input',
    ],
  },
} as const;

const LOCATIONS_TEST_NAMES = ['locations', 'locations-on-brand', 'locations-tertiary-on-brand-popover'] as const;

const getComboboxOpenTestConfigs = (packageName: string): ComboboxOpenTestConfig[] => {
  const ids = packageName === 'web' ? INPUT_IDS.web : INPUT_IDS['web-react'];

  return [
    { inputId: ids.default, testName: 'default' },
    { inputId: ids.preselected, testName: 'preselected' },
    { inputId: ids.searchResults, testName: 'search-results' },
    { inputId: ids.lastSearches, testName: 'last-searches-grid' },
    { inputId: ids.tip, testName: 'custom-content' },
  ];
};

const getLocationsInputIds = (packageName: string): readonly string[] => {
  return packageName === 'web' ? INPUT_IDS.web.locations : INPUT_IDS['web-react'].locations;
};

const isolateComboboxSection = async (page: Page, inputId: string): Promise<() => Promise<void>> => {
  await page.evaluate((id) => {
    const input = document.getElementById(id);
    const section = input?.closest('section');

    if (!section) {
      return;
    }

    document.querySelectorAll('main section, #root > section, body section').forEach((candidate) => {
      if (candidate !== section) {
        (candidate as HTMLElement).dataset.spiritE2eHidden = 'true';
        (candidate as HTMLElement).style.display = 'none';
      }
    });

    window.scrollTo(0, 0);
  }, inputId);

  return async () => {
    await page.evaluate(() => {
      document.querySelectorAll<HTMLElement>('[data-spirit-e2e-hidden="true"]').forEach((el) => {
        el.style.display = '';
        delete el.dataset.spiritE2eHidden;
      });
    });
  };
};

const runComboboxOpenTests = async (page: Page, componentName: string, packageName: string): Promise<void> => {
  for (const config of getComboboxOpenTestConfigs(packageName)) {
    const restoreSections = await isolateComboboxSection(page, config.inputId);
    const input = page.locator(`[id="${config.inputId}"]`);

    await input.click();

    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('dialog')).toBeVisible();

    await takeScreenshot(page, `${componentName}-${config.testName}`);
    await page.keyboard.press('Escape');

    await expect(input).toHaveAttribute('aria-expanded', 'false');

    await restoreSections();
    await page.waitForTimeout(300);
  }
};

/**
 * Locations: every demo has Praha preselected, so open the nested SplitTag distance select
 * (Combobox popover closes when the distance menu opens) and check its popover theme.
 *
 * @param page
 * @param componentName
 * @param packageName
 */
const runLocationsSplitTagOpenTest = async (
  page: Page,
  componentName: string,
  packageName: string,
): Promise<void> => {
  const inputIds = getLocationsInputIds(packageName);

  // Creating a SplitTag from an option click: deselect the preselected city and select it again.
  const [firstInputId] = inputIds;
  const restoreFirstSection = await isolateComboboxSection(page, firstInputId);
  const firstInput = page.locator(`[id="${firstInputId}"]`);
  const pragueRows = page.getByRole('row', { name: 'Praha, +5 km' });
  // All three demos have Praha preselected, so the other two rows stay on the page.
  const otherDemosRowCount = inputIds.length - 1;

  for (const expectedRowCount of [otherDemosRowCount, inputIds.length]) {
    const isExpanded = await firstInput.getAttribute('aria-expanded');

    if (isExpanded !== 'true') {
      await firstInput.click();
    }

    await page.getByRole('option', { name: 'Praha' }).first().click();

    await expect(pragueRows).toHaveCount(expectedRowCount);
  }

  await page.keyboard.press('Escape');
  await restoreFirstSection();

  for (const [index, inputId] of inputIds.entries()) {
    const restoreSections = await isolateComboboxSection(page, inputId);
    const input = page.locator(`[id="${inputId}"]`);
    const distanceTrigger = page.getByRole('button', { name: 'Select distance, selected +5 km' }).nth(index);

    await expect(page.getByRole('row', { name: 'Praha, +5 km' }).nth(index)).toBeVisible();

    await distanceTrigger.click();

    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(distanceTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('listbox', { name: 'Distance' })).toBeVisible();
    await expect(page.getByRole('listbox', { name: 'Locations' })).toBeHidden();

    await takeScreenshot(page, `${componentName}-${LOCATIONS_TEST_NAMES[index]}`);
    await page.keyboard.press('Escape');

    await expect(distanceTrigger).toHaveAttribute('aria-expanded', 'false');

    await restoreSections();
    await page.waitForTimeout(300);
  }
};

const runComponentCompareTests = ({ componentsDir, packageName, componentName }: TestConfig): void => {
  if (!packageName) {
    return;
  }

  const formattedPackageName = formatPackageName(packageName);

  test.describe('Test opened Combobox', () => {
    test(`Test ${componentName} component in ${formattedPackageName} package`, async ({ page, pageRetries }) => {
      try {
        // Taller than default Desktop Chrome so tall grid popovers are not clipped.
        await page.setViewportSize({ width: 1280, height: 960 });
        const url = getServerUrl(packageName);
        await retryPageGoto(page, normalizeUrl(url, componentsDir, componentName), { retries: pageRetries });
        await waitForPageLoad(page);
        await hideFromVisualTests(page);
        await runComboboxOpenTests(page, componentName, packageName);
        await runLocationsSplitTagOpenTest(page, componentName, packageName);
      } catch (error) {
        console.error(`Test for demo ${formattedPackageName} component ${componentName} failed. ${error}`);
        throw error;
      }
    });
  });
};

const componentName = 'UNSTABLE_Combobox';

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
