import path from 'node:path';

import { ROOT_CONFIG_FILE, ROOT_CONFIG_FILES } from './constants';

export const expectedRepositoryConfigPath = (repositoryRoot: string): string =>
  path.join(path.resolve(repositoryRoot), ROOT_CONFIG_FILE);

export const expectedRepositoryConfigPaths = (repositoryRoot: string): string[] =>
  ROOT_CONFIG_FILES.map((configFile) => path.join(path.resolve(repositoryRoot), configFile));
