# Exporters

## Figma

The [assets exporter][assets-readme] and the [tokens exporter][tokens-readme] read the same Figma access token.
This page covers the shared automation and setup that both exporters depend on. The shared code is described in the [shared package README][shared-readme].

### Automated Delivery

A Figma library publish syncs the generated files into the repositories that opted in.
The [assets exporter][assets-readme] and the [tokens exporter][tokens-readme] share the whole pipeline.
Only the generated files and the config section differ. See [ADR 019][adr-019] for the decision.

#### Connections

```mermaid
flowchart LR
    subgraph Figma
        assetsFile[Assets file]
        tokensFile[Product tokens files]
    end
    make[Make scenario]
    subgraph spirit[Spirit repository]
        router[figma-library-publish]
        assetsSync[figma-assets-sync]
        tokensSync[figma-tokens-sync]
        webhooks[figma-webhooks]
    end
    subgraph products[Product repositories]
        config[spirit.config.json]
        assetsPr[Assets pull request]
        tokensPr[Tokens pull request]
    end

    assetsFile -- library publish webhook --> make
    tokensFile -- library publish webhook --> make
    make -- repository dispatch: file_key, description --> router
    router -- reads once via GitHub App --> config
    router --> assetsSync
    router --> tokensSync
    assetsSync --> assetsPr
    tokensSync --> tokensPr
    webhooks -- creates missing webhooks --> tokensFile
    webhooks -- creates missing webhooks --> assetsFile
    webhooks -- reads file keys --> config
```

#### Workflow

```mermaid
sequenceDiagram
    actor Designer
    participant Figma
    participant Make
    participant Router as figma-library-publish
    participant Sync as assets and tokens sync
    participant Product as Product repository

    Designer->>Figma: Publish the library
    Figma->>Make: Webhook with file key and description
    Make->>Router: Repository dispatch
    Router->>Product: List repositories, read root spirit.config.json once
    Router->>Router: Keep the entries matching the file key
    alt No repository configures the file key
        Router-->>Make: Nothing to sync
    else Targets found
        Router->>Sync: Assets matrix and tokens matrix
        Router->>Router: Build and upload the standalone CLIs
        Sync->>Sync: Download the prepared CLI
        Sync->>Product: Sparse checkout of the config and the output directory
        Sync->>Figma: Read the file, fetch the publish notes
        Sync->>Sync: Mirror the generated files
        Sync->>Product: Push the automation branch, open or update the pull request
    end
```

#### Router

The router workflow `figma-library-publish.yaml` starts on a Figma library publish.
It can also be started manually, optionally with a Figma file key.
It calls `figma-assets-sync.yaml` for assets and `figma-tokens-sync.yaml` for product tokens.
Credentials live in the `figma` GitHub Actions environment.

The router authenticates as the GitHub App.
It probes the supported root config filenames in each repository the App can access through the GitHub Contents API.

- Discovery resolves the repository default branch to an exact commit and reads the first matching config at that revision.
- Repositories without a supported config, or without the `assets` or `tokens` section, are skipped for that section.
- Config files are parsed as data and never executed.
- A run is rejected if discovery produces more than 128 targets per section.
- Repository dispatch events must provide `client_payload.file_key`. Manual runs can synchronize every opted-in file.

Each configured target gets its own updating pull request.
The router builds the standalone CLIs once, and the sync jobs download them. They do not install this monorepo.

- The jobs check out the exact revision inspected by discovery.
  They use a non-cone sparse checkout limited to the discovered root config and the validated output directory.
- Figma publish notes are resolved inside each target job.
  They are written directly to a temporary pull request body file.
- Private checkout data and publish notes are never uploaded as workflow artifacts.

The orchestrator repository and its Actions run are public.
Job names and logs are redacted, and repository-specific values are masked before checkout.
Sparse checkout reduces the risk, but it is not a strict confidentiality boundary.
Git and GitHub Actions can still expose repository or tree metadata.
Repositories that require zero public metadata exposure must run synchronization from a private orchestrator.

To verify without waiting on designers, run Figma Library Publish by hand.
That skips Make and exercises the same router and sync jobs.

#### Make Bridge

Make ([make.com][make], Celonis) sits outside this repository.
It is the only hop between Figma's `LIBRARY_PUBLISH` webhooks and GitHub Actions.

- The scenario is not stored in Git. It is one Custom webhook scenario for every assets and tokens file.
- It `POST`s a `repository_dispatch` to this repository with `event_type: figma-library-publish` and a `client_payload` of `{ file_key, description }`.
- The Make organization and scenario setup are in the [Figma tokens maintainer runbook][maintainer-runbook] in Notion (Alma Career workspace, login required).

| Secret / piece               | Role                                                                  |
| ---------------------------- | --------------------------------------------------------------------- |
| `FIGMA_WEBHOOK_ENDPOINT`     | Make Custom webhook URL                                               |
| `FIGMA_WEBHOOK_PASSCODE`     | Shared with Figma when registering webhooks                           |
| `FIGMA_ACCESS_TOKEN`         | Reads files and manages webhooks (`webhooks:read` / `webhooks:write`) |
| `GH_APP_*`                   | Discovers product repos and opens pull requests                       |
| `figma-library-publish.yaml` | Router after Make's dispatch (or a manual run with a file key)        |
| `figma-webhooks.yaml`        | Creates missing file webhooks; defaults to dry run; never deletes     |

#### Figma Webhooks

Figma has no UI for these webhooks.
The manually triggered `figma-webhooks.yaml` workflow creates them through the Webhooks API for every configured file.
It defaults to a dry run:

```shell
yarn workspace @alma-oss/spirit-assets-exporter webhooks --dry-run
```

- It reads `FIGMA_ACCESS_TOKEN` (with `webhooks:read` and `webhooks:write` access), `FIGMA_WEBHOOK_ENDPOINT`, and `FIGMA_WEBHOOK_PASSCODE`.
- It creates missing library publish webhooks and reactivates matching paused webhooks. It never deletes a webhook.
- A file allows at most three webhooks. The assets file and every product tokens file each need one `LIBRARY_PUBLISH` webhook aimed at the same Make URL.
- Publishing the library fires the event, not only saving a variable. Creating a webhook also sends a `PING` that Make may forward as a dispatch.

#### Pull Requests

Branch name, commit message, and pull request title are optional. They belong on the `assets` or `tokens` section.
A target may override any of them. Omitted fields keep the defaults of the exporter.
`pullRequestTitle` is not copied from `commitMessage`.

Allowed placeholders: `{brand}`, `{slug}`, `{out}`, `{repo}`, `{owner}`. Unknown placeholders fail config parsing.

For `branch` only, interpolated `{brand}` and `{out}` are slugified, so names like `Práce` stay valid git refs.
`{slug}`, `{repo}`, and `{owner}` are left as-is.
If two targets in the same repository resolve to the same branch, that repository is skipped.

An existing automation branch is kept.

- A later sync appends a `fixup!` commit for the original App-authored sync commit.
- Later human commits, such as visual-test fixes, are preserved.
- The push is a normal fast-forward, so a concurrent branch update is rejected instead of overwritten.

An open pull request is updated in place.

- A closed, unmerged pull request is reopened. If it cannot be reopened, a new one is opened.
- A merged pull request stays merged. New changes open another pull request.
- A pull request that was deleted (HTTP 404) or is otherwise gone (HTTP 410) is replaced by a new one.
- A rerun with no changes does not add a commit. It refreshes the open pull request, reopens the closed one, or opens a replacement.

#### Opting in

A repository opts in by:

1. installing the same GitHub App, with `Contents: write` and `Pull requests: write`
2. merging a supported Spirit config at the repository root, see the [assets exporter configuration][assets-config] or the [tokens exporter configuration][tokens-config]
3. allowing the App to push the automation branch

The target repository does not run the exporter or store Figma credentials.

### Renew the Figma Access Token

The shared CI credential is a Figma [plan access token][figma-plan-access-tokens] named `figma-export-tokens-assets`.
Create it on the REST API tab. The token serves both the assets exporter and the tokens exporter. It belongs to the organization
plan, so it keeps working if the admin who created it leaves, and it expires after at most 365 days. GitHub Actions
reads it as the `FIGMA_ACCESS_TOKEN` secret of the [`figma` environment][figma-github-environment].

This section is for maintainers who manage the CI secret. Contributors running exports locally should create their own
[Figma personal access token][figma-personal-access-tokens] with the scopes listed in the [assets exporter][assets-readme]
or [tokens exporter][tokens-readme] README.

Figma does not document an expiry email, so set a reminder before the token expires.
Move the reminder each time you refresh the token. Use this Slack reminder text:

```text
/remind #spirit-design-system-notifications_en "Renew figma-export-tokens-assets before <expiry date>. Guide: https://github.com/alma-oss/spirit-design-system/blob/main/exporters/README.md#renew-the-figma-access-token" on <reminder date> at 9am
```

#### Set Up Two-Factor Authentication

Creating a plan access token requires multi-factor authentication on the organization admin account, unless the
organization requires members to log in with SSO. With that SSO setting, Figma will not let you enable its own
two-factor authentication; set it up with the identity provider instead.

Figma's own two-factor authentication is an authenticator app or SMS. The authenticator apps Figma lists are Google
Authenticator, Duo Mobile, Microsoft Authenticator, and Authy. Any app that scans the setup barcode and shows a
six-digit code works the same way. SMS is the "Send me an SMS instead" link in the setup dialog. Figma does not offer
a security key or a passkey for this step.

1. From the file browser, open the account menu and choose **Settings**.
2. On the **Security** tab, choose **Enable two-factor authentication**.
3. Finish the authenticator or SMS steps.
4. Save the recovery codes in a password manager.

See [Enable two-factor authentication][figma-two-factor].

#### Create the Token

1. Open [figma.com/developers/tokens][figma-developer-tokens] and stay on the **REST API** tab.
2. Choose **Generate REST API token**. This step requires two-factor authentication.
3. Name the token `figma-export-tokens-assets`. Set the expiration to 365 days.
4. Select these scopes on [figma.com/developers/tokens][figma-developer-tokens].
   - `file_comments:read`
   - `file_content:read`
   - `file_metadata:read`
   - `file_versions:read`
   - `file_variables:read`
   - `library_analytics:read`
   - `library_assets:read`
   - `library_content:read`
   - `team_library_content:read`
   - `file_dev_resources:read`
   - `folders:read`
   - `webhooks:read`
   - `webhooks:write`
5. Choose **All resources**.
6. Copy the secret. Figma shows it only once.
7. Update the `FIGMA_ACCESS_TOKEN` secret on the [`figma` environment][figma-github-environment].
8. If this replaces an existing token, revoke the previous `figma-export-tokens-assets` token after the new secret is saved.
9. Set the Slack reminder for a date before the expiry.

#### Prolong the Token

Refresh the token while it is still active. On [figma.com/developers/tokens][figma-developer-tokens], open the token's
menu and choose **Refresh token**. Figma extends the expiration by the original lifetime, counted from today, and shows
a new secret. The previous secret keeps working for 24 hours.

1. Copy the new secret.
2. Update `FIGMA_ACCESS_TOKEN` on the [`figma` environment][figma-github-environment] before those 24 hours end.
3. Move the Slack reminder to a date before the new expiry.

If the token has already expired or been revoked, refresh is not available. Create a new token with the same name,
scopes, and resources.

#### Turn Two-Factor Authentication Off

Turning two-factor authentication off does not revoke a plan access token. The token keeps authenticating, it stays
listed on [figma.com/developers/tokens][figma-developer-tokens], and its name, description, scopes, and resources can
still be edited. Creating a new token stays blocked until two-factor authentication is on again.

Turn it back on before the token expires, so a replacement can be created if a refresh is not enough. Disable it from
**Settings**, confirm your password, and enable it again from the **Security** tab. See
[Enable two-factor authentication][figma-two-factor].

[adr-019]: ../docs/decisions/019-figma-tokens-sync.md
[assets-config]: assets/README.md#configuration
[assets-readme]: assets/README.md
[figma-developer-tokens]: https://www.figma.com/developers/tokens
[figma-github-environment]: https://github.com/alma-oss/spirit-design-system/settings/environments
[figma-personal-access-tokens]: https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens
[figma-plan-access-tokens]: https://developers.figma.com/docs/rest-api/plan-access-tokens/
[figma-two-factor]: https://help.figma.com/hc/en-us/articles/360039817634-Enable-two-factor-authentication-2FA
[maintainer-runbook]: https://app.notion.com/p/4366f3e88bc281f4a0e1e5aca0c1037c?pvs=204
[make]: https://www.make.com
[shared-readme]: shared/README.md
[tokens-config]: tokens/README.md#configuration
[tokens-readme]: tokens/README.md
