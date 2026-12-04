# Figma Library Publish Router

Date: 2026-12-04

Status: accepted

## Context

[ADR 013][adr-013] moved icon delivery from Supernova to a Spirit-owned exporter. A Figma library publish of the assets
file reaches that exporter through a Make webhook and a `figma-library-publish` repository dispatch.

Product design tokens still reach repositories through manual exports. Product tokens files live in different Figma
teams of the same organization. Figma webhooks v2 support team, project, and file contexts but not the organization, so
each tokens file needs a webhook of its own. A new product must not need a change in this repository.

## Decision

- Every file webhook goes to one Make scenario. It forwards the file key and the publish description as one
  `figma-library-publish` dispatch and does no routing.
- One router workflow, `figma-library-publish.yaml`, discovers once. It lists the GitHub App repositories, reads each
  root `spirit.config.json` once, and keeps the `assets` entries and the `tokens.targets` entries whose file key matches.
  It outputs an assets matrix and a tokens matrix.
- `figma-assets-sync.yaml` and `figma-tokens-sync.yaml` are reusable workflows called by the router. Each one builds its
  own standalone CLI, syncs inside a sparse checkout, and delivers its own updating pull request. A failure in one does
  not block the other.
- GitHub App discovery, templates, delivery, publish notes, and webhook handling live in the private
  `@alma-oss/spirit-exporter-github` package. The assets and tokens exporters share it, and their pull requests are
  delivered by the same code.
- A manually triggered `figma-webhooks.yaml` collects every configured file key and creates the missing library publish
  webhooks. It defaults to a dry run and never deletes or changes a webhook it did not create.
- The router can be run by hand with an optional file key to get a product's first pull request or to re-run a sync.
- A product opts in with a `tokens.targets` entry in its `spirit.config.json`. The output directory of a source is
  mirrored, so it must contain only generated files.
- The connections between the systems and the step-by-step workflow are documented in the [tokens exporter README][tokens-readme],
  because they change with the workflows and the decision does not.

## Consequences

- Publishing any configured tokens file opens or updates one pull request per source in the product repository.
- Publishing the assets file opens the same assets pull requests as before.
- Adding a product needs Figma file access, the GitHub App installation, a `tokens.targets` entry, and one manual run of
  the webhooks workflow.
- A publish from a file that no repository configures syncs nothing.
- Each pull request lists the changed token files and the Figma publish notes.
- Two Figma tokens files in one team can share a Make scenario, but each still needs a webhook of its own.
- The `FIGMA_ACCESS_TOKEN` needs webhook write access and access to every product tokens file.
- The Make webhook is named for Spirit icons today and must forward every file key. Verify the passcode there.
- The router and the webhooks workflow run in this public repository, so the same metadata exposure as in
  [ADR 013][adr-013] applies. The webhooks workflow logs no file keys, endpoints, or passcodes.

[adr-013]: 013-figma-assets-sync.md
[tokens-readme]: ../../exporters/tokens/README.md#connections-and-workflow
