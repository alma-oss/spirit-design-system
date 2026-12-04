import { addDeliverOptions, assertFlagsHaveValues, readOption, runDeliver } from '../cli';

const deliverOptions = {
  appSlug: 'app',
  base: 'main',
  bodyPath: 'body.md',
  branch: 'chore/sync',
  commitMessage: 'chore: sync',
  out: 'out',
  owner: 'org',
  repo: 'repo',
  repositoryRoot: 'target',
  title: 'Sync',
};

describe('assertFlagsHaveValues', () => {
  it('accepts flags with values', () => {
    expect(() => assertFlagsHaveValues(['--out', 'x', '--brand=y'], ['--out', '--brand'])).not.toThrow();
  });

  it.each([[['--out']], [['--out', '--brand', 'x']], [['--out=']]])('rejects %j', (argv) => {
    expect(() => assertFlagsHaveValues(argv, ['--out'])).toThrow('--out requires a value.');
  });
});

describe('readOption', () => {
  it('prefers the camelCase key and ignores non-string values', () => {
    expect(readOption({ outPath: 'a', 'out-path': 'b' }, 'outPath', 'out-path')).toBe('a');
    expect(readOption({ 'out-path': 'b' }, 'outPath', 'out-path')).toBe('b');
    expect(readOption({ outPath: true }, 'outPath', 'out-path')).toBeUndefined();
  });
});

describe('addDeliverOptions', () => {
  it('registers every deliver option', () => {
    const flags: string[] = [];
    const command = {
      option: (flag: string) => {
        flags.push(flag);

        return command;
      },
    };

    addDeliverOptions(command);

    expect(flags).toContain('--branch');
    expect(flags).toHaveLength(10);
  });
});

describe('runDeliver', () => {
  it('passes the options to the delivery and reports the result', async () => {
    const deliver = jest.fn().mockResolvedValue({ changed: true });
    const log = jest.fn();

    await runDeliver(deliverOptions, { deliver, githubToken: 'token' }, 'Token', log);

    expect(deliver).toHaveBeenCalledWith({ ...deliverOptions, token: 'token' });
    expect(log).toHaveBeenCalledWith('Token changes delivered.');
  });

  it('reports an unchanged result and reads GH_TOKEN by default', async () => {
    const original = process.env.GH_TOKEN;
    const deliver = jest.fn().mockResolvedValue({ changed: false });
    const log = jest.fn();

    process.env.GH_TOKEN = 'env-token';

    try {
      await runDeliver(deliverOptions, { deliver }, 'Token', log);
    } finally {
      process.env.GH_TOKEN = original;
    }

    expect(deliver).toHaveBeenCalledWith(expect.objectContaining({ token: 'env-token' }));
    expect(log).toHaveBeenCalledWith('No token changes to deliver.');
  });

  it('requires every option', async () => {
    await expect(
      runDeliver({ ...deliverOptions, branch: undefined }, { githubToken: 't' }, 'Token', jest.fn()),
    ).rejects.toThrow('--branch is required.');
  });

  it('falls back to an empty token', async () => {
    const original = process.env.GH_TOKEN;
    const deliver = jest.fn().mockResolvedValue({ changed: false });

    delete process.env.GH_TOKEN;

    try {
      await runDeliver(deliverOptions, { deliver }, 'Token', jest.fn());
    } finally {
      if (original !== undefined) {
        process.env.GH_TOKEN = original;
      }
    }

    expect(deliver).toHaveBeenCalledWith(expect.objectContaining({ token: '' }));
  });

  it('uses the real delivery by default and fails without a token', async () => {
    await expect(runDeliver(deliverOptions, { githubToken: '' }, 'Token', jest.fn())).rejects.toThrow(
      'GH_TOKEN is required',
    );
  });
});
