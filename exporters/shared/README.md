# Spirit Exporter Shared

`@alma-oss/spirit-exporter-shared` holds the code that the [assets exporter][assets-readme] and the
[tokens exporter][tokens-readme] share: config loading and GitHub delivery. The package is private and not
published to npm.

## Entry Points

- `@alma-oss/spirit-exporter-shared/config` loads and validates the root Spirit config.
- `@alma-oss/spirit-exporter-shared/github` discovers opted-in repositories, delivers pull requests, and manages
  Figma library publish webhooks.

## Modules

### Config (`src/config`)

- Loads the root Spirit config (`spirit.config.json` and the other supported filenames).
- Parses the file as static JSON5. Config files are never executed.
- Resolves the expected paths of repository configs.
- Validates the `tokens` section.

### GitHub (`src/github`)

- Discovers the repositories that the GitHub App can access, with a concurrency limit.
- Enforces the target limit of 128 per section.
- Delivers the automation branch and the pull request, including the fixup and reopen rules.
- Expands the branch, commit, and pull request templates, and holds their defaults.
- Creates and reactivates Figma library publish webhooks.
- Provides the `deliver` command of the standalone CLI.

The delivery behavior is documented once, in [Automated Delivery][automated-delivery]. This package
README only describes the code.

## Commands

```shell
yarn workspace @alma-oss/spirit-exporter-shared test        # lint, types, and unit tests with coverage
yarn workspace @alma-oss/spirit-exporter-shared test:unit   # unit tests only
yarn workspace @alma-oss/spirit-exporter-shared types       # type check
```

[assets-readme]: ../assets/README.md
[automated-delivery]: ../README.md#automated-delivery
[tokens-readme]: ../tokens/README.md
