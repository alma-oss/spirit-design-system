/**
 * Entry of the standalone bundle `dist/standalone.mjs` that the Figma tokens workflows run: `sync` and `deliver`.
 */
import { runTokensCli } from '../cli';

runTokensCli(process.argv.slice(2)).catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
