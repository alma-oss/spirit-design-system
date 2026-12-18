import { type Page } from './fixtures';

/**
 * Hides every demo section except the one containing the element with the given id,
 * so a tall popover is not cropped by the viewport. Returns a function that restores the sections.
 *
 * @param {Page} page
 * @param {string} elementId - id of an element inside the section to keep visible
 * @returns {Promise<() => Promise<void>>} a function that shows the hidden sections again
 */
export const isolateSection = async (page: Page, elementId: string): Promise<() => Promise<void>> => {
  const hasSection = await page.evaluate((id) => {
    const section = document.getElementById(id)?.closest('section');

    if (!section) {
      return false;
    }

    document.querySelectorAll('main section, #root > section, body section').forEach((candidate) => {
      if (candidate !== section) {
        (candidate as HTMLElement).dataset.spiritE2eHidden = 'true';
        (candidate as HTMLElement).style.display = 'none';
      }
    });

    window.scrollTo(0, 0);

    return true;
  }, elementId);

  if (!hasSection) {
    throw new Error(`Cannot isolate the section: no section contains the element with id "${elementId}".`);
  }

  return async () => {
    await page.evaluate(() => {
      document.querySelectorAll<HTMLElement>('[data-spirit-e2e-hidden="true"]').forEach((el) => {
        el.style.display = '';
        delete el.dataset.spiritE2eHidden;
      });
    });
  };
};
