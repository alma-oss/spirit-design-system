import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import {
  assertContainedInRoot,
  assertNoSymlinkComponents,
  assertRelativeOutputPath,
  expectedRepositoryConfigPath,
  expectedRepositoryConfigPaths,
  isContainedInRoot,
  toTargetSlug,
} from '../paths';

describe('path helpers', () => {
  it('should treat nested paths as contained and escaped paths as outside', () => {
    expect(isContainedInRoot('/repo/packages/icons/src/svg', '/repo')).toBe(true);
    expect(isContainedInRoot('/repo', '/repo')).toBe(true);
    expect(isContainedInRoot('/other/svg', '/repo')).toBe(false);
    expect(() => assertContainedInRoot('/other/svg', '/repo', 'Output')).toThrow(/outside the repository/);
  });

  it('should build a stable slug from an output path', () => {
    expect(toTargetSlug('packages/icons/src/svg')).toBe('packages-icons-src-svg');
    expect(toTargetSlug('???')).toBe('assets');
  });

  it('should ignore missing nested output directories when checking for symlinks', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-assets-paths-'));

    try {
      await mkdir(path.join(repositoryRoot, 'packages'));

      await expect(assertNoSymlinkComponents(repositoryRoot, repositoryRoot)).resolves.toBeUndefined();
      await expect(
        assertNoSymlinkComponents(repositoryRoot, path.join(repositoryRoot, 'packages/icons/src/svg')),
      ).resolves.toBeUndefined();
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });
});

describe('assertRelativeOutputPath', () => {
  it('should reject absolute and parent-directory output paths', () => {
    expect(() => assertRelativeOutputPath('/tmp/svg')).toThrow(/relative path/);
    expect(() => assertRelativeOutputPath('C:\\Windows\\Temp')).toThrow(/relative path/);
    expect(() => assertRelativeOutputPath('../escape')).toThrow(/\.\./);
    expect(() => assertRelativeOutputPath('a/./b')).toThrow(/"\." path segments/);
    expect(() => assertRelativeOutputPath('a//b')).toThrow(/empty path segments/);
    expect(() => assertRelativeOutputPath('.git')).toThrow(/Git metadata/);
    expect(() => assertRelativeOutputPath('a/.GIT/hooks')).toThrow(/Git metadata/);
    expect(() => assertRelativeOutputPath('packages/icons/src/svg')).not.toThrow();
  });
});

describe('assertNoSymlinkComponents', () => {
  it('should reject a symlinked path component', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-exporter-shared-symlink-'));

    try {
      await mkdir(path.join(repositoryRoot, 'real'));
      await symlink(path.join(repositoryRoot, 'real'), path.join(repositoryRoot, 'link'));

      await expect(assertNoSymlinkComponents(repositoryRoot, path.join(repositoryRoot, 'link/out'))).rejects.toThrow(
        /symlink/,
      );
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });

  it('should rethrow unexpected file system errors', async () => {
    const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), 'spirit-exporter-shared-error-'));

    try {
      await writeFile(path.join(repositoryRoot, 'file'), '');

      await expect(assertNoSymlinkComponents(repositoryRoot, path.join(repositoryRoot, 'file/out'))).rejects.toThrow();
    } finally {
      await rm(repositoryRoot, { recursive: true, force: true });
    }
  });
});

describe('expectedRepositoryConfigPath', () => {
  it('should be re-exported from the shared config package', () => {
    expect(expectedRepositoryConfigPath('/repo')).toBe('/repo/spirit.config.json');
    expect(expectedRepositoryConfigPaths('/repo')[0]).toBe('/repo/spirit.config.json');
  });
});
