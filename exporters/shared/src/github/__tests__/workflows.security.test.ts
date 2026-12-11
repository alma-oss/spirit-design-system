import { readFile } from 'node:fs/promises';
import path from 'node:path';

const workflowsDirectory = path.resolve(import.meta.dirname, '../../../../../.github/workflows');
const readWorkflow = (name: string): Promise<string> => readFile(path.join(workflowsDirectory, name), 'utf8');

const SYNC_WORKFLOW = 'figma-sync.yaml';
const ALL_WORKFLOWS = [SYNC_WORKFLOW, 'figma-library-publish.yaml', 'figma-webhooks.yaml'];

// `${{ ... }}` is built from parts so these checks never match their own source
const expression = (value: string): string => ['$', '{{ ', value, ' }}'].join('');

/**
 * Lines of every `run:` script block, where an expression would be expanded into shell source.
 *
 * @param workflow
 */
const runScriptLines = (workflow: string): string[] => {
  const lines = workflow.split('\n');
  const scripts: string[] = [];

  lines.forEach((line, index) => {
    const match = line.match(/^(\s*)(?:- )?run:\s*(.*)$/);

    if (!match) {
      return;
    }

    const [, indent, inline] = match;

    if (inline && !['|', '>', '|-', '>-'].includes(inline)) {
      scripts.push(inline);

      return;
    }

    for (let next = index + 1; next < lines.length; next += 1) {
      const nextIndent = lines[next].match(/^(\s*)/)?.[1].length ?? 0;

      if (lines[next].trim() && nextIndent <= indent.length) {
        break;
      }

      scripts.push(lines[next]);
    }
  });

  return scripts;
};

/**
 * The text of one step of a job, from its `- name:` line up to the next step.
 *
 * @param workflow - Workflow source.
 * @param name - Name of the step.
 */
const stepOf = (workflow: string, name: string): string => {
  const start = workflow.indexOf(`      - name: ${name}\n`);

  if (start === -1) {
    throw new Error(`Step "${name}" is missing`);
  }

  const end = workflow.indexOf('\n      - name:', start + 1);

  return workflow.slice(start, end === -1 ? undefined : end);
};

describe('Figma sync workflows security policy', () => {
  describe('figma-sync.yaml', () => {
    it('should be a reusable workflow without triggers of its own or a concurrency group', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).toMatch(/^on:\n {2}workflow_call:/m);
      expect(workflow).not.toMatch(
        /^ {2}(?:push|pull_request|pull_request_target|repository_dispatch|workflow_dispatch):/m,
      );
      // The router holds the group; a called workflow in the same group would wait for its caller forever
      expect(workflow).not.toContain('concurrency:');
    });

    it('should download the standalone CLI of its kind prepared by the router', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).toContain(`name: spirit-${expression('inputs.kind')}-cli`);
      expect(workflow).toContain('uses: actions/download-artifact@');
    });

    it('should keep private target metadata out of public job names and artifacts', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).not.toMatch(/name:\s+.*matrix\./);
      expect(workflow).not.toContain('name: figma-publish-notes');
      expect(workflow).not.toContain('Download Figma publish notes');
    });

    it('should check out only the inspected config revision and output directory', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).toContain(`ref: ${expression('matrix.ref')}`);
      expect(workflow).not.toContain('filter:');
      expect(workflow).toContain('sparse-checkout-cone-mode: false');
      expect(workflow).toContain(`/${expression('matrix.configFile')}`);
      expect(workflow).toContain(`/${expression('matrix.out')}/`);
      expect(workflow).toContain(`CONFIG_FILE: ${expression('matrix.configFile')}`);
      expect(workflow).toContain('--config="target/$CONFIG_FILE"');
      expect(workflow).toContain('persist-credentials: false');
    });

    it('should not pass untrusted pull request text through GitHub output delimiters', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).not.toContain(['body: $', '{{'].join(''));
      expect(workflow).toContain('--body-path "$PR_BODY_PATH"');
      expect(workflow).not.toContain('peter-evans/create-pull-request');
    });

    it('should scope the GitHub App token to the target repository', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).toContain(`owner: ${expression('matrix.owner')}`);
      expect(workflow).toContain(`repositories: ${expression('matrix.repo')}`);
      expect(workflow).toContain('permission-contents: write');
      expect(workflow).toContain('permission-pull-requests: write');
    });

    it('should run the matrix jobs independently', async () => {
      const workflow = await readWorkflow(SYNC_WORKFLOW);

      expect(workflow).toContain('fail-fast: false');
      expect(workflow).toContain(`matrix: ${expression('fromJSON(inputs.matrix)')}`);
    });

    it('should sync assets without a file key or a pull request body', async () => {
      const step = stepOf(await readWorkflow(SYNC_WORKFLOW), 'Sync assets from Figma');

      expect(step).toContain(`if: ${expression("inputs.kind == 'assets'")}`);
      expect(step).not.toContain('--file-key');
      expect(step).not.toContain('--body-path');
    });

    it('should sync tokens for one target by its complete identity and write the pull request body', async () => {
      const step = stepOf(await readWorkflow(SYNC_WORKFLOW), 'Sync tokens from Figma');

      expect(step).toContain(`if: ${expression("inputs.kind == 'tokens'")}`);
      expect(step).toContain(`FILE_KEY: ${expression('matrix.fileKey')}`);
      expect(step).toContain('--file-key="$FILE_KEY"');
      expect(step).toContain('--body-path="$PR_BODY_PATH"');
    });

    it('should build the pull request body by hand only for assets', async () => {
      const step = stepOf(await readWorkflow(SYNC_WORKFLOW), 'Build pull request body');

      expect(step).toContain(`if: ${expression("inputs.kind == 'assets'")}`);
    });
  });

  describe('figma-library-publish.yaml', () => {
    it('should be started only by a library publish dispatch or by hand', async () => {
      const workflow = await readWorkflow('figma-library-publish.yaml');

      expect(workflow).toMatch(/^on:\n {2}workflow_dispatch:/m);
      expect(workflow).toMatch(/repository_dispatch:\n {4}types:\n {6}- figma-library-publish\n/);
      expect(workflow).not.toMatch(/^ {2}(?:push|pull_request|pull_request_target):/m);
    });

    it('should discover once and route to the sync workflow for both kinds without making them wait for each other', async () => {
      const workflow = await readWorkflow('figma-library-publish.yaml');

      expect(workflow.match(/exporter discover$/gm)).toHaveLength(1);
      expect(workflow).toContain('yarn workspace @alma-oss/spirit-assets-exporter build');
      expect(workflow).toContain('yarn workspace @alma-oss/spirit-tokens-exporter build:standalone');
      expect(workflow).toContain('name: spirit-assets-cli');
      expect(workflow).toContain('name: spirit-tokens-cli');
      expect(workflow.match(/uses: \.\/\.github\/workflows\/figma-sync\.yaml$/gm)).toHaveLength(2);
      expect(workflow).toContain('uses: ./.github/workflows/figma-sync.yaml\n    with:\n      kind: assets\n');
      expect(workflow).toContain('uses: ./.github/workflows/figma-sync.yaml\n    with:\n      kind: tokens\n');
      expect(workflow).toContain(`matrix: ${expression('needs.discover.outputs.assets-matrix')}`);
      expect(workflow).toContain(`matrix: ${expression('needs.discover.outputs.tokens-matrix')}`);
      expect(workflow.match(/needs: discover$/gm)).toHaveLength(2);
      expect(workflow).not.toMatch(/needs: \[?(?:assets|tokens)/);
      expect(workflow).not.toContain('always()');
      expect(workflow.match(/!cancelled\(\)/g)).toHaveLength(4);
    });

    it('should take the file key from the dispatch payload or the manual input only through the environment', async () => {
      const workflow = await readWorkflow('figma-library-publish.yaml');

      expect(workflow).toContain(
        `DISPATCH_FILE_KEY: ${expression('github.event.client_payload.file_key || inputs.file_key')}`,
      );
      expect(workflow).toContain(
        'concurrency:\n  group: figma-library-publish\n  cancel-in-progress: false\n  queue: max',
      );
    });

    it('should give the jobs read-only repository access', async () => {
      const workflow = await readWorkflow('figma-library-publish.yaml');

      expect(workflow).toMatch(/^permissions:\n {2}contents: read\n/m);
      expect(workflow).not.toContain('contents: write');
    });
  });

  describe('figma-webhooks.yaml', () => {
    it('should be started by hand only and default to a dry run', async () => {
      const workflow = await readWorkflow('figma-webhooks.yaml');

      expect(workflow).toMatch(/^on:\n {2}workflow_dispatch:/m);
      expect(workflow).not.toMatch(/^ {2}(?:push|pull_request|pull_request_target|repository_dispatch|schedule):/m);
      expect(workflow).toMatch(/dry_run:[\s\S]*?default: true\n/);
    });

    it('should pass the credentials and the dry run flag only through the environment of the step', async () => {
      const workflow = await readWorkflow('figma-webhooks.yaml');

      ['FIGMA_ACCESS_TOKEN', 'FIGMA_WEBHOOK_ENDPOINT', 'FIGMA_WEBHOOK_PASSCODE', 'GH_APP_PRIVATE_KEY'].forEach(
        (secret) => {
          expect(workflow).toContain(`${secret}: ${expression(`secrets.${secret}`)}`);
        },
      );

      expect(workflow).toContain(`DRY_RUN: ${expression('inputs.dry_run')}`);
      expect(workflow).toContain('contents: read');
      expect(workflow).not.toContain('contents: write');
    });
  });

  describe.each(ALL_WORKFLOWS)('%s', (file) => {
    it('should never expand untrusted inputs or secrets into a shell script', async () => {
      const scripts = runScriptLines(await readWorkflow(file)).join('\n');

      expect(scripts).not.toContain('client_payload');
      expect(scripts).not.toContain(expression('inputs.'));
      expect(scripts).not.toContain(expression('secrets.'));
      expect(scripts).not.toContain(expression('github.event.'));
    });

    it('should not persist checkout credentials', async () => {
      const workflow = await readWorkflow(file);
      const checkouts = workflow.match(/uses: actions\/checkout@/g) ?? [];
      const unpersisted = workflow.match(/persist-credentials: false/g) ?? [];

      expect(unpersisted).toHaveLength(checkouts.length);
    });

    it('should pin third-party actions to an exact version and lock them in actions.lock', async () => {
      const uses = (await readWorkflow(file)).match(/uses: (?!\.\/|\$\/)\S+/g) ?? [];
      const lockfile = await readWorkflow('actions.lock');

      expect(lockfile).toContain(`'.github/workflows/${file}':`);

      uses.forEach((line) => {
        const action = line.replace(/^uses: /, '');

        expect(action).toMatch(/@v\d+\.\d+\.\d+$/);
        expect(lockfile).toContain(`'${action}'`);
      });
    });
  });
});
