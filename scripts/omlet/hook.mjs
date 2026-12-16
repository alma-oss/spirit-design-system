/**
 * Omlet CLI hook: adds custom properties to detected components.
 * Use them in Omlet to build tags and charts, e.g. adoption of stable vs. UNSTABLE_ components.
 *
 * @see https://github.com/zeplin/omlet/blob/main/docs/cli/custom-component-properties/cli-hooks.md
 */
import fs from 'node:fs';
import path from 'node:path';

const PACKAGE_NAME = '@alma-oss/spirit-web-react';
const COMPONENT_DIR_PATTERN = /^(.*\/components\/[^/]+)\//;

const directoryExists = (directoryPath) => {
  try {
    return fs.statSync(directoryPath).isDirectory();
  } catch {
    return false;
  }
};

/** @type {import('@omlet/cli').Hooks['afterScan']} */
export const afterScan = (components) => {
  components
    .filter((component) => component.packageName === PACKAGE_NAME)
    .forEach((component) => {
      const filePath = path.resolve(component.filePath);
      const componentDir = filePath.replace(/\\/g, '/').match(COMPONENT_DIR_PATTERN)?.[1];

      component.setMetadata('isUnstable', component.name.startsWith('UNSTABLE_'));
      component.setMetadata('hasStories', componentDir ? directoryExists(path.join(componentDir, 'stories')) : false);
      component.setMetadata('hasTests', componentDir ? directoryExists(path.join(componentDir, '__tests__')) : false);
    });
};
