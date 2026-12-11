# Figma Exporters

The [assets exporter](assets/README.md) and the [tokens exporter](tokens/README.md) read the same Figma access token.
This page covers the shared setup that both exporters depend on.

## Renew the Figma Access Token

The shared personal access token is named `figma-export-tokens-assets`. It serves both the assets exporter and the
tokens exporter. Figma expires it after 90 days. GitHub Actions reads it as the `FIGMA_ACCESS_TOKEN` secret of the
[`figma` environment][figma-github-environment]. Local asset and token export reads the same variable from the shell, or
from an ignored `.env` file.

Renew the token when the Slack reminder arrives, about a week before it expires:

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
7. Post the next reminder to `#spirit-design-system-support_cs_en`, one week before the new expiration. The message
   links back to this section:

```text
/remind #spirit-design-system-support_cs_en "figma-export-tokens-assets expires in about a week. Renew FIGMA_ACCESS_TOKEN: https://github.com/alma-oss/spirit-design-system/blob/main/exporters/README.md#renew-the-figma-access-token" on <month> <day> at 9am
```

The token that expires in March 2027 needs its reminder on 04.03.2027:

```text
/remind #spirit-design-system-support_cs_en "figma-export-tokens-assets expires in about a week. Renew FIGMA_ACCESS_TOKEN: https://github.com/alma-oss/spirit-design-system/blob/main/exporters/README.md#renew-the-figma-access-token" on 04.03.2027 at 9am
```

[figma-github-environment]: https://github.com/alma-oss/spirit-design-system/settings/environments
[figma-personal-access-tokens]: https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens
