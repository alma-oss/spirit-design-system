# Contributing to Spirit Design System

Thank you for your contribution to this project! ❤️
Here are some tips how to make your contributing efforts efficient and eventually accepted & merged:

- [General Usage](#general-usage)
- [Decisions](#decisions)
- [Project Structure](#project-structure)
- [Development](#development)
- [Commit Conventions](#commit-conventions)
- [Code Style](#code-style)
- [Documenting the Components](#documenting-the-components)
- [Figma Code Connect](#figma-code-connect)
- [Testing](#testing)
- [Publishing](#publishing)

## General Usage

This project uses `makefile` for managing various chores, like dependency installation, testing, linting etc. Make sure you run `make` right after you clone the repository - it will set you up with everything needed to get started. Once you are done with that, have a look at what commands (targets) are available for you to run using `make` - `make install` etc.

## Decisions

The reasoning behind various [decisions][decisions] made for the Spirit Design System. A good historical record.

## Project Structure

This project is a monorepo managed by [Lerna][lerna-home]. This means that each folder inside the [packages/][packages] directory represents a package published to npm. The root directory also contains _package.json_ file but this is only used for local development purposes and does not represent something that is ever published to npm (you might notice that it only contains _devDependencies_ and no prod dependencies 🤷‍♂️).

## Development

See [Developer Handbook][developer-handbook] for more information about development.

## Commit Conventions

All commits you make SHOULD adhere to our commit guidelines. We use [conventional commits][conventional-commits] strategy with a slight modification of our own - [@lmc-eu/commitlint-config][commitlint-config]. This is later used during the release phase to determine how to bump the packages' version numbers based on commit history. 🚀

### Commit Message Format

We have very precise rules over how our Git commit messages MUST be formatted.
This format leads to **easier-to-read commit history**.

Each commit message consists of a **header**, a **body**, and a **footer**.

```txt
<header>
<BLANK LINE>
<body>
<BLANK LINE>
<footer>
```

The `header` is mandatory and MUST conform to the [Commit Message Header](#commit-header) format.

The `body` is optional but recommended for all commits except for those of type "Docs".
When the body is present it MUST be at least 20 characters long and MUST conform to the [Commit Message Body](#commit-body) format.

The `footer` is optional. The [Commit Message Footer](#commit-footer) format describes what the footer is used for and the structure it MUST have.

#### Commit Message Header

```txt
<type>(<scope>): <short summary>
  │       │             │
  │       │             └─⫸ Summary in present tense. Sentence case. No period at the end.
  │       │
  │       └─⫸ Commit Scope: analytics|design-tokens|icons|web|web-react|
  |                          exporter-tokens|exporter-assets|ci|repo
  │
  └─⫸ Commit Type: Feat|Fix|Perf|Revert|Docs|Style|Refactor|Test|Chore|Deps
```

The `<type>` and `<summary>` fields are mandatory, the `(<scope>)` field is optional.

##### Type

MUST be one of the following:

- **Chore**: Changes to our CI configuration files and scripts (for example CircleCI, Sauce Labs) or changes that affect the build system
- **Deps**: Changes to dependencies
- **Docs**: Documentation only changes
- **Feat**: A new feature
- **Fix**: A bug fix
- **Perf**: A code change that improves performance
- **Refactor**: A code change that neither fixes a bug nor adds a feature
- **Revert**: Reverting code changes
- **Test**: Adding missing tests or correcting existing tests
- **Style**: Changes to code style or styling of components and pages

##### Scope

The scope SHOULD be the name of the npm package affected (as perceived by the person reading the changelog generated from commit messages).

The following is the list of supported scopes:

- Apps:
  - `demo`
- Exporters:
  - `exporter-assets`
  - `exporter-tokens`
- Packages:
  - `analytics`
  - `codemods`
  - `design-tokens`
  - `icons`
  - `web`
  - `web-react`
- Repository-wide:
  - `ci`: used for changes that affect the Continuous Integration process and builds
  - `repo`: used for repository-wide changes
  - none/empty string: useful for `Test` and `Refactor` changes that are done across all packages (for example `Test: Add missing unit tests`) and for docs changes that are not related to a specific package (for example `Docs: Fix typo in the tutorial`).

##### Summary

Use the summary field to provide a succinct description of the change:

- use the imperative, present tense: "change" not "changed" nor "changes"
- use the sentence case (capitalize the first letter of the sentence)
- no dot (.) at the end

#### Commit Message Body

Just as in the summary, use the imperative, present tense: "fix" not "fixed" nor "fixes".

Explain the motivation for the change in the commit message body. This commit message SHOULD explain _why_ you are making the change.
You can include a comparison of the previous behavior with the new behavior to illustrate the impact of the change.

#### Commit Message Footer

The footer can contain information about breaking changes and deprecations and is also the place to reference GitHub issues, Jira tickets, and other PRs that this commit closes or is related to.

For example:

```txt
BREAKING CHANGE: <breaking change summary>
<BLANK LINE>
<breaking change description + migration instructions>
<BLANK LINE>
Fixes #<issue number>
```

The breaking change section SHOULD start with the phrase "BREAKING CHANGE: " followed by a summary of the breaking change, a blank line, and a detailed description of the breaking change that also includes migration instructions.

### Revert Commits

If the commit reverts a previous commit, it SHOULD begin with `Revert: `, followed by the header of the reverted commit.

The content of the commit message body SHOULD contain:

- information about the SHA of the commit being reverted in the following format: `This reverts commit <SHA>`,
- a clear description of why the commit message is being reverted.

### Before Commit

Test your code before committing with `% yarn test` or `% yarn packages:test`. It will run type linting, code listing, testing, and code formatting.

## Code Style

This project uses Prettier for code formatting. You can run `make format` to format all your code before you submit your code for review.

## Documenting the Components

1. All components MUST be documented in a `README` file in the root of the component, for example `packages/web-react/Accordion/README.md`.
2. The documentation MUST be written in Markdown.
3. The documentation MUST contain at least a basic example usage of the component.
4. For complex components or components with subcomponents, the documentation SHOULD contain examples of individual building blocks as well as an example composition.
5. Component and subcomponent props MUST be documented in a table.
   1. The table MUST be placed in a section introduced by a headline called `API`.
   2. The table MUST contain the following columns:
      - `Name` — the name of the prop, for example `title`
      - `Type` — the type of the prop, for example `string`, `number`, `bool`, `[horizontal | vertical]`, an existing [dictionary][dictionary], etc.
      - `Default` — the default value of the prop, for example `null` or `—` (em-dash) if there is no default value
      - `Required` — if the prop is required `✓` or not `✕`
      - `Description` — the description of the prop, for example `Title of the accordion`
   3. The props MUST be sorted alphabetically by their name.

## Figma Code Connect

[Figma Code Connect][figma-code-connect] links Cyborg Design System components to their Figma counterparts,
showing developers the correct code to use when inspecting designs in [Figma Dev Mode][figma-dev-mode].

### Prerequisites

To implement Code Connect for components, you need:

1. **Figma Desktop App or Remote MCP** - Code Connect works with the Figma desktop application or via [remote MCP server][figma-mcp-server]
2. **Access Token** - Generate a [personal access token][figma-access-token] from your Figma account settings
3. **Environment Variable** - Set your token as an environment variable:

```bash
export FIGMA_ACCESS_TOKEN=your-token-here
```

Or create a `.env` file in the `packages/web-react` directory:

```bash
FIGMA_ACCESS_TOKEN=your-token-here
```

### Configuration

Code Connect configuration is defined in `packages/web-react/figma.config.json`.

### Connected Components

You can see which components are already connected by looking for files
with the suffix `.figma.ts` in their component directory in `figma` folder.

### Creating New Connections

To connect a new component to Figma:

```bash
yarn workspace @alma-oss/spirit-web-react run figma:connect
```

This will guide you through the process of creating a new Code Connect file.
Alternatively, you can create the file manually by following the pattern in existing `*.figma.ts` files.

### Publishing to Figma

To publish Code Connect files to Figma:

```bash
# Publish all Code Connect files
yarn workspace @alma-oss/spirit-web-react run figma:publish

# Unpublish everything
yarn workspace @alma-oss/spirit-web-react run figma:unpublish
```

See the [Figma Code Connect documentation][figma-code-connect-unpublish] for instructions on unpublishing individual nodes.

### Viewing in Figma

Once published, developers can:

1. Open the [SPIRIT DESIGN SYSTEM - UI Kit][figma-design-file] file in Figma Dev Mode
2. Select any connected component instance in the OPU components section
3. View the corresponding React code in the "Code" tab
4. Copy the code snippet directly
5. Use Code Connect components in Figma MCP code output when working with AI assistants

### Resources

- [Figma Code Connect Documentation][figma-code-connect]
- [Code Connect Quickstart Guide][figma-quickstart]
- [Connecting React Components Guide][figma-react-guide]
- [Figma Code Connect CLI Commands][figma-cli]

## Testing

Each package contains a script called `test`.
Using this you can test the entire package and verify that all parts of the package are in good shape and all rules are met.

The testing script includes:

- linting using [ESLint][eslint]
- checking format using the [Prettier][prettier]
- checking types using the [TypeScript][typescript] compiler
- running unit test using the [Jest][jest]

### Unit Testing

You can run unit testing via `test:unit` scripts.
The top-level `yarn test:unit` runs only the projects affected against `origin/main`;
use `yarn test:unit:all` to run everything (for example after a Node.js or tooling bump).
For all available scripts see the package's `package.json` file.

### Manual Testing

For a better testing experience, we are using deploy previews on Netlify.
If your modification affects the publishable code and when you create a PR, every push then will be deployed to Netlify.
Netlify will create a deploy preview and you can test your changes there.
Netlify will also attach a link to the deploy preview to your PR so you can easily access it.

#### Readable Netlify Links

For a better UI experience when searching for the deploy preview link, you can use this [Gist with userContent.css][netlify-preview-gist].

### Storybook MCP

Storybook MCP is available for local Storybook development and for the public Netlify Storybook deployment.

- Local MCP endpoint: `http://localhost:6006/mcp`
- Netlify MCP endpoint: `https://spirit-design-system-storybook.netlify.app/mcp`

To connect from an MCP client, use:

```bash
npx mcp-add --type http --url "http://localhost:6006/mcp" --scope project
npx mcp-add --type http --url "https://spirit-design-system-storybook.netlify.app/mcp" --scope project
```

The Netlify endpoint is backed by a Netlify Function (`apps/storybook/netlify/functions/storybook-mcp.mjs`) that serves MCP from Storybook manifests generated in the static build. Keep this function and the `/mcp` redirect in sync when changing Storybook hosting configuration.
See [Storybook MCP overview][storybook-mcp-overview] and [sharing guidance][storybook-mcp-sharing] for upstream details.

### Story UI

[Story UI][story-ui] generates screens from a text prompt, using the Spirit components.
The generation runs on a shared server, which is deployed from [`designSystems-spiritApps`][story-ui-server].

To use it locally, you need the VPN or the corporate network, and the token of the development server. Ask the maintainers for it.

```bash
STORY_UI_TOKEN=<token> yarn storybook:ui
```

Then select **Story UI** in the toolbar of any story. If Chrome asks to let the page access devices on your local network, allow it.
To use a server that runs on your computer instead, add `STORY_UI_URL=http://localhost:4001`.
A generated screen is saved on the server, so open the address of the server to see it rendered.

Netlify deploys include Story UI too, deploy previews use the development server and production uses the production server.
`yarn storybook` and Chromatic do not include it.
Netlify needs the variable `STORY_UI_TOKEN` with the token of the server for each context.
Do not mark it with "Contains secret values", or the build fails.
The token is built into the page, so anyone who can open the Storybook can read it. The server is protected by being reachable only from the VPN and the corporate network.

`@tpitre/story-ui` is patched in `.yarn/patches/`, because the Storybook manager runs a different React than the project. Check the patch when you upgrade the package.

### End-to-End Testing

For detailed information about writing and extending E2E tests, see the [E2E Testing Guidelines][e2e-testing] and [Accessibility Testing][accessibility-testing].

#### On CI Pipeline

In CI we use Netlify to test against.

To enable visual regression testing on CI, you need to add label `run-visual-tests` to your PR.
Then the tests will be run against the Netlify deployment on every change pushed.

The tests also run automatically, without the label, on every PR that changes any file in `tests/e2e` (for example an updated visual snapshot).

When the tests fail, there will be a comment in the PR with a link to the report and a message about the failure will be raised in the Slack channel `#spirit-design-system-notifications_en`.
You can also find the report URL in the GitHub Actions run under the `Run actions/upload-artifact` section.
Look for `Artifact download URL: https://github.com/alma-oss/spirit-design-system/actions/runs/<run-id>/artifacts/<artifact-id>`.

### Developing and Testing GitHub Actions

It can be time-consuming and painful to test GitHub Actions.
First, you have to change the GitHub Actions file locally, push your local code into the GitHub repository, and wait for the result.

To solve this issue, you can use [act][act] command-line tool to test and write the GitHub actions locally.

For more, please read the article [How to Run GitHub Actions Locally with the act command-line tool][act-article].

## Publishing

This project uses GitHub Actions to publish the packages automatically to npm.
New packages are published after the new tag is pushed to the main branch.
PR can be merged only by the appropriate group of maintainers.

### Branch Protection

Our release branches are guarded by [Repository Rulesets][github-rulesets]. You can find and edit
the rulesets under the repository's **Settings → Rules → Rulesets**.

Rulesets let us define required reviews, required status checks, linear history, etc. for
everyone, while also naming specific **bypass actors** that are exempt from some or all of those
rules. This is what allows `almaoss-spirit-design-system[bot]` (the GitHub App used by the
`Version` stage described below) to push version bump commits and tags directly to these branches,
without opening a pull request, while regular contributors still go through PR review as usual.

### Authentication

The release process involves two independent authentication mechanisms, one per stage of the `Release` workflow.

#### GitHub (`Version` Workflow)

The `Version` stage of the [`Release`][release-action] workflow authenticates as a GitHub App rather than a personal access token.
A short-lived installation token is minted per run via `actions/create-github-app-token`, using the
`GH_APP_CLIENT_ID` and `GH_APP_PRIVATE_KEY` secrets. Commits, tags, and releases it creates are attributed to
`almaoss-spirit-design-system[bot]`. Unlike the PAT (tied to a personal account and requiring manual
renewal), this token is org-owned, scoped to this repository, and expires automatically.

**If the `Version` stage fails with an authentication or permission error**, check the GitHub App's
installation in the org's [GitHub App settings][github-app-settings] (find the app tied to
`almaoss-spirit-design-system[bot]`):

- Confirm the app is still installed on this repository.
- Confirm its permissions cover what the workflow needs (`contents: write`).
- Confirm the private key hasn't been rotated without updating the `GH_APP_PRIVATE_KEY` secret.

#### npm ([`Publish`][publish-action] Workflow)

Once `Version` pushes a new tag, the `Publish` workflow authenticates to the npm registry using
[OIDC Trusted Publishers][npm-trusted-publishers] instead of a stored token. GitHub issues a
short-lived OIDC token (via `permissions: id-token: write`), which npm exchanges for a publish
token scoped to that single run — there is no `NPM_TOKEN`/`NODE_AUTH_TOKEN` secret to manage.
`NPM_CONFIG_PROVENANCE: true` additionally attaches build provenance to each published package.

This only works because the workflow runs under the `npm-registry` GitHub Actions environment,
and each published package (`@alma-oss/spirit-web`, `@alma-oss/spirit-web-react`,
`@alma-oss/spirit-design-tokens`, etc.) has this exact repository, workflow file (`release.yaml`, the
calling workflow — npm does not look at the reusable `publish.yaml`), and environment registered as its
Trusted Publisher on npmjs.com.

**If the `Publish` stage fails with an npm authentication or 403 error**:

- Confirm the `npm-registry` environment still exists and is referenced correctly in
  [`publish.yaml`][publish-action] (called from [`release.yaml`][release-action]).
- Check the affected package's Trusted Publisher configuration on npmjs.com (package →
  Settings → Publishing access) — the trust link is matched by exact repo/workflow
  file/environment name, so renaming any of them silently breaks it.

### Steps to Create a New Package Version

Merge all appropriate PRs you want to publish into the appropriate branch

- branches:
  - `main` - for the latest stable version

#### Automatically

1. Go to repository **Actions** tab and select the `Release` workflow
   i. or go to the [workflow page directly][release-action]
2. On the right top corner, click on the `Run workflow` button
   i. Select the branch you want to publish from (e.g. `main`)
   ii. You can check the `Dry run` checkbox to run the workflow without publishing the packages
   iii. Confirm version push by writing `yes` in the input field (otherwise the changes will not be pushed)
   iv. Click on the `Run workflow` button
   ![Run version workflow](./static/version-workflow-run.jpg)
3. Check that the version number is correct and everything looks good during the workflow run or try the dry run first
4. Publishing and release notes follow in the same run: the `Publish` stage ([`publish.yaml`][publish-action], uses `build` script and
   `make publish` command) runs only when the version step pushed a release commit with tags, then the `Release Notes` stage opens a PR
   with the generated notes and posts them to Slack after the PR is merged

#### Manually (Fallback Option)

1. Run `make pristine` and `make install` to ensure that your local copy is clean and up to date
2. Run the `make version` command to bump the version number in packages (a new version number is determined automatically based on commit history)
3. Check that the version number is correct and everything looks good
4. Run `make build` to build the packages
5. Run `make publish` to publish the packages to npm (you will be prompted to enter your npm credentials or confirmation code)
6. Push changes and tags to repository
   6a. Run manually `git push && git push --tags` to push the changes to the remote
   6b. or use `git push --follow-tags` to push the changes and tags at once (works only when tags are annotated).

Both manual and automatic workflows are interchangeable.
If something went wrong you can always go step-by-step through the manual process.
Both workflows are using the same scripts and commands.

### Testing Publishing Locally

To verify that the Lerna catalog resolution patch correctly resolves Yarn `catalog:` references
before releasing, you can run the local publish test against an isolated Verdaccio registry.
See [Local Publish Testing][local-publish-testing] for full instructions.

### Release Notes

Fill in a [template in Slack Canvases][release-notes-template] for the Spirit Release Notes.

You can use `/spirit:release-notes` [skill to create a new release note][release-notes-skill] using your agent.

Use the relevant messages from the `#spirit-design-system-notifications_en` Slack
channel that are sent to this channel after the automated publish is done.

1. On the left panel of the Slack App there are Canvases. Click on them.
2. On the right top corner, there should be a green "+ New" button. Click on it.
3. Use option "Start from a Template"
4. Find "Spirit Design System Release Notes"
5. And then click "Use template"
6. And you should be ready to prepare a new release notes.

Then share the link to the release notes in the `#spirit-design-system-team_cs_en` Slack channel to get reviews and feedback.

After the release notes are ready, you can publish them (copy&paste from canvas) to the `#spirit-design-system-announcements_cs_en` Slack channel.

> If you have further questions do not hesitate to open an issue and ask us! ❤️

[accessibility-testing]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/contribution/accessibility-testing.md
[act]: https://github.com/nektos/act
[act-article]: https://www.freecodecamp.org/news/how-to-run-github-actions-locally/
[commitlint-config]: https://github.com/alma-oss/code-quality-tools/tree/main/packages/commitlint-config
[conventional-commits]: https://www.conventionalcommits.org
[decisions]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/decisions/README.md
[developer-handbook]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/contribution/development.md
[dictionary]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/DICTIONARIES.md
[e2e-testing]: https://github.com/alma-oss/spirit-design-system/tree/main/docs/contribution/e2e-testing.md
[eslint]: https://eslint.org/
[figma-access-token]: https://developers.figma.com/docs/code-connect/quickstart-guide/#before-you-begin
[figma-cli]: https://github.com/figma/code-connect
[figma-code-connect]: https://developers.figma.com/docs/code-connect/
[figma-code-connect-unpublish]: https://developers.figma.com/docs/code-connect/troubleshooting/#unpublishing-code-connect
[figma-design-file]: https://www.figma.com/design/w9Ca4hvkuYLshsrHu1bYwT/SPIRIT-DESIGN-SYSTEM--UI-Kit-
[figma-dev-mode]: https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode
[figma-mcp-server]: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/
[figma-quickstart]: https://developers.figma.com/docs/code-connect/quickstart-guide/#before-you-begin
[figma-react-guide]: https://developers.figma.com/docs/code-connect/react/
[github-app-settings]: https://github.com/organizations/alma-oss/settings/apps
[github-rulesets]: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets
[jest]: https://jestjs.io/
[lerna-home]: https://lerna.js.org
[local-publish-testing]: tools/README.md
[netlify-preview-gist]: https://gist.github.com/adamkudrna/694f3048c1338f07375b9b8af24afe2f
[npm-trusted-publishers]: https://docs.npmjs.com/trusted-publishers
[packages]: packages/
[prettier]: https://prettier.io/
[publish-action]: https://github.com/alma-oss/spirit-design-system/actions/workflows/publish.yaml
[release-action]: https://github.com/alma-oss/spirit-design-system/actions/workflows/release.yaml
[release-notes-skill]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/release-notes/README.md
[release-notes-template]: https://almamedia.slack.com/docs/T0325RBAD/F08D6U6EAKH
[storybook-mcp-overview]: https://storybook.js.org/docs/ai/mcp/overview
[storybook-mcp-sharing]: https://storybook.js.org/docs/ai/mcp/sharing
[story-ui]: https://github.com/southleft/story-ui
[story-ui-server]: https://github.com/almacareer/designSystems-spiritApps/tree/main/apps/story-ui
[typescript]: https://www.typescriptlang.org/
