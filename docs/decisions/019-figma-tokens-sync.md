# Figma Tokens Sync

Date: 2026-12-04

Status: accepted

## Context

[ADR 013][adr-013] moved icon delivery from Supernova to a Spirit-owned exporter and left design-token export on
Supernova until that workflow was replaced.

Product design tokens still reached repositories through manual or Supernova-backed exports. Figma is already the source
of truth for product token files, and those files live in different Figma teams of the same organization. A new product
must be able to opt in without a change in this repository.

## Decision

- Product tokens are synchronized from the Figma REST API with a Spirit-owned exporter CLI, not through Supernova.
- A Figma library publish of a configured tokens file starts Spirit automation that opens or updates a pull request in
  each opted-in product repository.
- Products opt in with a `tokens.targets` entry in their root `spirit.config.json`. Adding a brand does not require a
  change in this repository.
- The assets path from [ADR 013][adr-013] and the tokens path share the same publish entry point and the same delivery
  code. How the router, Make bridge, and webhooks are wired is documented in the
  [tokens exporter README][tokens-readme], because that changes with the workflows and is not the decision.

## Consequences

- Product token delivery no longer depends on Supernova for the Figma sync path. The Pulsar Supernova adapter remains
  only until that library entry is removed.
- Publishing a configured tokens file opens or updates one pull request per matching source; a file that no repository
  configures syncs nothing.
- Adding a brand needs Figma file access, the GitHub App installation, a `tokens.targets` entry, and the webhooks
  checklist in [Adding a Brand][adding-a-brand].
- The same public-orchestrator metadata exposure as in [ADR 013][adr-013] applies.
- The “Supernova remains for design-token export” point in [ADR 013][adr-013] is superseded for the Figma sync path.

[adr-013]: 013-figma-assets-sync.md
[adding-a-brand]: ../../exporters/tokens/README.md#adding-a-brand
[tokens-readme]: ../../exporters/tokens/README.md#connections-and-workflow
