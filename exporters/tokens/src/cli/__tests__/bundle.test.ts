import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const bundlePath = path.resolve(__dirname, '../../../dist/standalone.mjs');

describe('standalone CLI bundle', () => {
  it('starts without the monorepo node_modules', async () => {
    expect(existsSync(bundlePath)).toBe(true);

    const { stdout: help } = await execFileAsync(process.execPath, [bundlePath, '--help'], {
      cwd: path.parse(bundlePath).root,
      timeout: 10_000,
    });
    const { stdout: deliverHelp } = await execFileAsync(process.execPath, [bundlePath, 'deliver', '--help'], {
      timeout: 10_000,
    });

    expect(help).toContain('sync');
    expect(help).toContain('deliver');
    expect(deliverHelp).toContain('--branch');
  });

  it('exits with a message for a missing repository root', async () => {
    await expect(execFileAsync(process.execPath, [bundlePath, 'sync'], { timeout: 10_000 })).rejects.toMatchObject({
      stderr: expect.stringContaining('--repository-root is required.'),
    });
  });
});
