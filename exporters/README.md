# Figma Exporters

The [assets exporter](assets/README.md) and the [tokens exporter](tokens/README.md) read the same Figma access token.
This page covers the shared setup that both exporters depend on.

## Renew the Figma Access Token

The shared personal access token is named `figma-export-tokens-assets`. It serves both the assets exporter and the
tokens exporter in CI. Figma expires it after 90 days. GitHub Actions reads it as the `FIGMA_ACCESS_TOKEN` secret of the
[`figma` environment][figma-github-environment].

This section is for maintainers who manage the CI secret. Contributors running exports locally should create their own
Figma personal access token with the scopes listed in the [assets exporter](assets/README.md) or
[tokens exporter](tokens/README.md) README.

A daily workflow, `.github/workflows/figma-token-check.yaml`, calls the Figma API with the token. It fails when Figma
rejects the token and posts a notification to `#spirit-design-system-notifications_en`. The check runs only after the
token stops working, so note the expiry date when you create the token and renew it before then.

Renew the token when the daily check fails, or before the expiry date:

1. In Figma, open [Settings → Security → Personal access tokens][figma-personal-access-tokens].
2. Generate a new token named `figma-export-tokens-assets` and set the expiration to 90 days.
3. Check these scopes:
   - `current_user:read`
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
4. Copy the token. Figma shows it only once.
5. Update the `FIGMA_ACCESS_TOKEN` secret on the [`figma` environment][figma-github-environment]. The sync workflow runs
   in that environment.
6. Revoke the previous `figma-export-tokens-assets` token in Figma.
7. Rerun the **Figma Token Check** workflow to confirm the new secret works.

[figma-github-environment]: https://github.com/alma-oss/spirit-design-system/settings/environments
[figma-personal-access-tokens]: https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens
