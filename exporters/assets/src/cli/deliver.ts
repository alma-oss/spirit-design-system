import {
  addDeliverOptions,
  DELIVER_FLAGS_REQUIRING_VALUE,
  runDeliver,
  type DeliverCliDependencies,
} from '@alma-oss/spirit-exporter-shared/github';

import type { createBaseProgram } from './shared';

export { DELIVER_FLAGS_REQUIRING_VALUE, type DeliverCliDependencies };

export const registerDeliverCommand = (
  program: ReturnType<typeof createBaseProgram>,
  options: DeliverCliDependencies & { log: (message: string) => void },
) =>
  addDeliverOptions(
    program.command('deliver').describe('Deliver synchronized assets through an owned pull request'),
  ).action((opts: Record<string, string | boolean | undefined>) => runDeliver(opts, options, 'Asset', options.log));
