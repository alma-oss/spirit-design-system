# vitest-config-spirit

Shared [Vitest](https://vitest.dev) configuration for Spirit Design System. Successor of `jest-config-spirit`.

```ts
// vitest.config.ts
import { mergeConfig } from 'vitest/config';
import { config } from 'vitest-config-spirit'; // or 'vitest-config-spirit/jsdom'

export default mergeConfig(config, {});
```
