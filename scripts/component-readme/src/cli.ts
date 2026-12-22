import path from 'node:path';
import sade from 'sade';
import { buildReadmes, writeReadme } from './build.js';
import { ReadmeError } from './errors.js';

const REPO_ROOT = path.resolve(import.meta.dirname, '../../..');

const relative = (file: string): string => path.relative(REPO_ROOT, file);

const run = async (action: () => Promise<number>): Promise<void> => {
  try {
    process.exitCode = await action();
  } catch (error) {
    if (error instanceof ReadmeError) {
      console.error(`✗ ${error.message}`);
      process.exitCode = 1;

      return;
    }

    throw error;
  }
};

const program = sade('component-readme');

program
  .command('build [component]')
  .describe('Write the READMEs that the component specs describe')
  .action((component?: string) =>
    run(async () => {
      const statuses = await buildReadmes(REPO_ROOT, component);

      statuses.forEach((status) => {
        if (status.stale) {
          writeReadme(status);
        }

        console.log(`${status.stale ? '✎ written  ' : '✓ unchanged'} ${relative(status.target.output)}`);
      });

      return 0;
    }),
  );

program
  .command('check [component]')
  .describe('Fail when a README differs from what the component specs build')
  .action((component?: string) =>
    run(async () => {
      const stale = (await buildReadmes(REPO_ROOT, component)).filter((status) => status.stale);

      if (stale.length === 0) {
        console.log('✓ All component READMEs are up to date.');

        return 0;
      }

      stale.forEach(({ target }) => console.error(`✗ ${relative(target.output)} is out of date`));
      console.error('Edit the sections or the spec, then run `yarn readme:build` and commit the result.');

      return 1;
    }),
  );

program.parse(process.argv);
