# Verification Recipes

Concrete commands for each step, with fallbacks for environments without a given MCP server. Learned from real acceptance sessions — each pitfall below actually happened.

## Jira

Site: `almacareer.atlassian.net` (Atlassian Cloud), reached through the Atlassian MCP. No API token is needed. Operations that are not primary tools run through `executeRead` / `executeWrite` with `cloudId: almacareer.atlassian.net`.

| Operation        | Atlassian MCP operation       | Tool           | Notes                                                              |
| ---------------- | ----------------------------- | -------------- | ------------------------------------------------------------------ |
| Get issue        | `getJiraIssue`                | primary        | `view: "evidence"` adds custom fields                              |
| Get comments     | `listJiraIssueComments`       | primary        | Pages with `startAt`; `getJiraIssue` embeds at most 20             |
| Add comment      | `addOrEditJiraIssueComment`   | primary        | `contentFormat: "html"`; pass `commentId` to edit in place         |
| List transitions | `listJiraIssueTransitions`    | `executeRead`  | Returns the target status of each transition                       |
| Apply transition | `transitionJiraIssue`         | primary        | Use the id resolved from the list                                  |
| Attach file      | `uploadAttachmentToJiraIssue` | `executeWrite` | Two phases: run the returned `uploadCommand`, then attach `fileId` |

Pitfalls:

- An authentication error on every call means the Atlassian MCP needs to be signed in again.
- The comment returned by the write call is not the stored body — re-fetch.
- Transition IDs differ between workflows and issue states; always pick by name (`Accept`, `Deny`).

## Gathering Context From the Ticket

Do this in Step 1, in one pass, before asking the user anything. Each source answers a different question; none is
complete alone. The PR may sit in a repository other than Spirit.

| Source                                                 | Gives you                                             | How                                                                                                                                                                          |
| ------------------------------------------------------ | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Development` custom field                             | Whether a PR exists, its state, and the host (GitHub) | `getJiraIssue` with `view: "evidence"`; counts only, no URL                                                                                                                  |
| Web links                                              | PR, deploy and doc URLs added by hand                 | `listJiraIssueRemoteIssueLinks` through `executeRead`                                                                                                                        |
| Issue links and parent epic                            | Related tickets that name environments, hosts, repos  | `fields.issuelinks` in the evidence view; read the epic description                                                                                                          |
| Description and comments                               | PR links, "deployed on …", environment names          | `getJiraIssue`, `listJiraIssueComments`; extract every `https://` URL                                                                                                        |
| Atlassian graph (`getGraphContext`, `getPullRequests`) | PRs, repositories and deployments bound to the issue  | Use if the tool exists; it can time out or return nothing, so never rely on it                                                                                               |
| GitHub search                                          | The PR itself; a candidate until confirmed            | `gh search prs "<KEY>" --owner <owner>` first; all of GitHub only if that finds nothing; confirm with the ticket key or URL in the PR title, description, branch, or commits |

Rules:

- The `Development` field tells you what to expect. It can show, for example, one open GitHub pull request and four
  successful builds but no URL. If it reports a PR and your search returns none, the search is wrong, not conclusive.
  Keep searching.
- Prefer a link on the ticket to a search result. When you search, state that the PR was found by search.
- From the PR, derive the deployment instead of asking: the repository's deploy workflows and deployments
  (`gh api repos/<owner>/<repo>/deployments`), bot comments, the changed files (`netlify.toml`, CDK `config.ts`,
  `README`) for hostnames, and the head SHA for the freshness check. Treat a hostname taken from a README or config
  as a candidate and verify it (see Infrastructure Tickets).
- Report the gathered context to the user in a few lines (PR, repository, environment candidates, what is missing).
  Ask once, and only for what is still missing: a URL, a VPN, an AWS profile.

## GitHub

| Need                 | GitHub MCP                                       | `gh` CLI                                                                |
| -------------------- | ------------------------------------------------ | ----------------------------------------------------------------------- |
| Find PR for a ticket | search pull requests `<KEY> repo:<owner>/<repo>` | `gh pr list --repo <owner>/<repo> --state all --search "<KEY>"`         |
| PR state, head SHA   | pull request read `get`                          | `gh pr view <N> --repo <owner>/<repo> --json state,headRefOid,mergedAt` |
| Changed files        | pull request read `get_files`                    | `gh pr view <N> --repo <owner>/<repo> --json files`                     |
| Review threads       | pull request read `get_review_comments`          | `gh api repos/<owner>/<repo>/pulls/<N>/comments --paginate`             |
| Review bodies        | pull request read `get_reviews`                  | `gh pr view <N> --repo <owner>/<repo> --json reviews`                   |
| Netlify bot comments | pull request read `get_comments`                 | `gh pr view <N> --repo <owner>/<repo> --comments`                       |
| Commits for a ticket | list commits / search                            | `git log origin/main --oneline --grep "#<KEY>"`                         |

Label the PR after acceptance (the `jira-accepted` label already exists; do not create it):

```bash
gh label list --repo <owner>/<repo> --search jira-accepted
gh pr edit <N> --repo <owner>/<repo> --add-label jira-accepted
gh pr view <N> --repo <owner>/<repo> --json labels --jq '[.labels[].name]'
```

The GitHub MCP has no label-write tool, so use `gh` for this step.

Pitfalls:

- `gh` can return `HTTP 401: Bad credentials` because of a stale `GH_TOKEN` in the environment — retry with `env -u GH_TOKEN gh …` (works when a local `gh` login exists in the keyring) before falling back to the MCP. Where `GH_TOKEN` is the only credential (e.g. CI), use the GitHub MCP directly.
- GitHub MCP PR searches can return tens of KB; prefer `gh … --json … --jq` for PR, check-run, and label lookups.
- The GitHub MCP can return 404 for repositories it has no access to while `gh` works — switch to `gh`.
- A PR search can return several PRs mentioning the key (earlier drafts, related tickets). Match on the ticket key or URL in the PR title, description, branch name, or commits, since not every repository uses an `Issue reference` section.
- The PR named in a ticket comment may be closed unmerged, with the work landed by a different PR.

## Netlify Deploy Previews

- Demo: `https://deploy-preview-<PR>--spirit-design-system.netlify.app`
- Storybook: `https://deploy-preview-<PR>--spirit-design-system-storybook.netlify.app`
- Docsite: `https://deploy-preview-<PR>--spirit-design-system-docsite.netlify.app`
- Production demo: `https://spirit-design-system.netlify.app`

Each Netlify bot comment on the PR has a "Latest commit" row — compare it with the PR head SHA to detect a stale preview.

A site is not built for a PR that doesn't touch its paths (see `[context.deploy-preview] ignore` in `apps/demo/netlify.toml`, `apps/storybook/netlify.toml`, `apps/docsite/netlify.toml`).

Demo page paths — the component directory is **lowercased** and the trailing slash is required (`Box/` returns a 301 to `box/`):

- `/packages/web/src/scss/components/<name>/`
- `/packages/web-react/src/components/<name>/`
- Unstable components use the lowercase `unstable_` prefix, e.g. `/packages/web-react/src/components/unstable_tile/`.

Storybook story IDs:

```bash
curl -s "https://deploy-preview-3011--spirit-design-system-storybook.netlify.app/index.json" \
  | grep -oE '"id":"components-box[^"]*"'
```

Link a story as `<storybook>/?path=/docs/<id>` (docs page) or `?path=/story/<id>` (single story); render it without the Storybook UI at `<storybook>/iframe.html?viewMode=story&id=<id>`.

## Browser

Use any browser automation your environment has. Without one, use [`../scripts/verify.mjs`](../scripts/verify.mjs):

```bash
# Computed styles of every element whose own text matches, at two widths
node .agents/skills/accept-jira-issue/scripts/verify.mjs \
  --url "<page-url>" --text "With radius per corner" \
  --props border-start-start-radius,border-start-end-radius,border-end-end-radius,border-end-start-radius \
  --widths 375,1400

# Elements by CSS selector, plus a screenshot per width
node .agents/skills/accept-jira-issue/scripts/verify.mjs \
  --url "<page-url>" --selector ".shadow-100" --props box-shadow \
  --screenshot /tmp/DS-2774-acceptance/shadow.png
```

Pitfalls:

- Playwright's bundled browser is often not downloaded in this repository — the script launches the locally installed Google Chrome (`channel: 'chrome'`) and falls back to the bundled one.
- Storybook never reaches `networkidle` — navigate with `load` and wait for the element instead.
- A real-input scroll check (bugs like "cannot scroll with wheel/touch") — drive the page with Playwright's `page.mouse.move` + `page.mouse.wheel(0, 200)` over the scroller, and for touch use a mobile context (`hasTouch`, `isMobile`, 375px) with CDP `Input.synthesizeScrollGesture` (`gestureSourceType: 'touch'`, negative `yDistance`). Read `scrollTop` after a ~600ms wait. Run the same script against production and the PR preview and print both.
- Demo modals: after closing one dialog, wait for `dialog[open]` to detach (plus ~500ms for the animation) before clicking the next trigger, otherwise the old dialog "intercepts pointer events".
- Run ad-hoc Playwright scripts from inside the repository (copy to a throwaway file, delete after) so `@playwright/test` resolves; from the scratchpad it does not. Pass URL and label as separate arguments.
- A browser MCP that fails with "The browser is already running for <profile dir>" has a stale Chrome holding its dedicated profile. Find its PID with `pgrep -fa "<profile-dir-name>"`, check that the command line is the dedicated automation profile and not the user's own browser, and ask the user before killing it (or ask them to close that window), then retry.
- Browser MCP screenshot tools may refuse to write outside their configured workspace roots ("not within any of the configured workspace roots"). Do not fight it: either save somewhere the tool allows, or use `verify.mjs --screenshot`. If no screenshot can be saved, drop the "Screenshots attached" line from the Jira comment and write "No screenshots attached" under Not verified.
- A one-shot page script that returns headings, links, and element counts (`h1`, `h2`, `a[href="#"]`, `document.querySelectorAll(...).length`) is enough evidence for text and link claims; no screenshot needed.
- Prefer text output (computed values, accessibility tree) over screenshots; take screenshots only for the 1–2 most visual criteria.

### Link Checks (Product Tickets)

To check that links on a staging page resolve, run this in the page context (browser console or the browser tool's evaluate):

```js
const links = [...document.querySelectorAll('footer a[href]')].map((a) => a.href);
const results = await Promise.all(
  links.map(async (href) => {
    try {
      const response = await fetch(href, { redirect: 'manual' });
      return { href, status: response.status, type: response.type };
    } catch (error) {
      return { href, error: String(error) };
    }
  }),
);
console.table(results);
```

Cross-origin links return an opaque response — open them and check the page title instead.

## Infrastructure Tickets

For tickets whose result is not a web page (a health endpoint, an ALB setting, a backend route).

Use the AWS CLI as the default way to verify anything that runs in AWS. The deployed resource is the evidence; the CDK
diff is only the intent, and an HTTP probe shows behaviour but not configuration.

### AWS CLI

Read-only only: `describe-*`, `list-*`, `lookup-*`, `filter-log-events`, `sts get-caller-identity`. Do not use a `get-*`
wildcard: it matches calls that read or mint secrets. Never run `secretsmanager get-secret-value`, `ssm get-parameter(s)`
with `--with-decryption`, `sts get-session-token`, or `ecr get-login-password`. Never
`create-*`, `update-*`, `delete-*`, `put-*`, `register-*`, `run-task`, `start-*`, `stop-*`, or a CDK/CloudFormation
deploy. If a check needs a write, ask the user to run it.

Set up:

1. Find the profile: `aws configure list-profiles`. Pick the one that matches the environment in the ticket or PR
   (account IDs and names are in the repository's AWS README or CDK `config.ts`), and say which you chose.
2. Check the session: `aws sts get-caller-identity --profile <profile> --query Account --output text`. The account must
   equal the environment's account. If the SSO session expired, ask the user to run `aws sso login --profile <profile>`
   in their own terminal, then retry. Pass `--profile` on every call and never export or print credentials. If the
   `aws` binary is missing or the account is unreachable, mark the infrastructure criteria Not verifiable.
3. Resolve the deployment region from the ticket, deployment configuration, or resource ARN before regional calls.
   Pass the verified region with `--region <region>` on every regional call; do not assume the profile default matches
   the deployment. If the region cannot be identified, ask the user.

Which call answers which criterion:

| Criterion is about                    | Call                                                                                                                                                                                                                                                                     |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Load balancer health check, listeners | `elbv2 describe-load-balancers`, `describe-target-groups`, `describe-listeners`                                                                                                                                                                                          |
| Targets healthy after a change        | `elbv2 describe-target-health --target-group-arn <arn>`                                                                                                                                                                                                                  |
| Which image or revision is running    | `ecs list-services` / `describe-services` (deployments, rollout state), `describe-task-definition`                                                                                                                                                                       |
| A container's environment, secrets    | `ecs describe-task-definition --query 'taskDefinition.containerDefinitions[].environment[].name'` (names only)                                                                                                                                                           |
| Hostname and where it points          | `route53 list-hosted-zones`, `list-resource-record-sets`; `elbv2 describe-load-balancers` DNSName                                                                                                                                                                        |
| Certificates                          | `acm list-certificates`, `describe-certificate`                                                                                                                                                                                                                          |
| Network access                        | `ec2 describe-security-groups`                                                                                                                                                                                                                                           |
| Runtime errors after the change       | `logs filter-log-events --log-group-name <name> --filter-pattern <text> --start-time <ms>`                                                                                                                                                                               |
| Stack state and last recorded drift   | `cloudformation describe-stacks`, `describe-stack-events`; inspect `DriftInformation.StackDriftStatus` and `LastCheckTimestamp`. If drift is `NOT_CHECKED` or the check predates the relevant change, mark drift Not verifiable and ask the user to run drift detection. |
| Alarms                                | `cloudwatch describe-alarms`                                                                                                                                                                                                                                             |

Compare the PR head SHA or the commit in the image tag with what runs, so the evidence refers to this change and not
to an older deployment. Quote resource names and the observed values in the report, with the profile and account.

### Order

Order that avoids repeated round trips:

1. **Read the deployed state first** with the AWS CLI above, e.g. `aws elbv2 describe-target-groups --profile <profile>`
   (`HealthCheckPath`, matcher) and `aws elbv2 describe-target-health --target-group-arn <arn>`. Follow
   `LoadBalancerArns` with
   `aws elbv2 describe-load-balancers --load-balancer-arns <arn> --profile <profile> --region <region>` to read `DNSName`,
   then use the application's DNS records to identify the hostname for the HTTP/TLS probe.
2. **Probe the deployed URL** with `curl -i`. Check the response is the expected format (JSON, not the SPA HTML fallback).
3. **Run the PR locally** for behaviour you must not trigger on a shared environment (for example the database being
   down). It is for failure paths only and needs no cloud access. Ask the user to approve it first, and do not run it
   for a PR from a fork or from an author you can't vouch for. Start the process without AWS credentials
   (`env -u AWS_PROFILE -u AWS_ACCESS_KEY_ID -u AWS_SECRET_ACCESS_KEY -u AWS_SESSION_TOKEN …`). Use a temporary worktree outside the user's checkout, `docker run --rm` for dependencies on free ports, and
   remove all of it afterwards. Report this evidence as "observed locally at PR head", never as observed on the deployment.

Pitfalls:

- Hostnames in READMEs and CDK config can be stale or wrong. Prefer the host from the deployed resources (Route 53,
  load balancer) and sanity-check any host before probing: an internal ALB must resolve to a private IP (`dig +short <host>`). Use normal TLS verification to validate the certificate chain, expiry, and hostname, including
  Subject Alternative Names and valid wildcard matches. Stop and ask on unexpected DNS or TLS failures (a public IP, a
  CNAME to an unrelated host, an expired certificate); do not assume they prove the server is wrong, and do not use
  `curl -k`.
- A healthy target in the target group, with the health check path set to the new route, is evidence that the route
  returns the expected status to the ALB.
- A code-only analysis is not a verdict. Say so, and move on to running or probing.

## Shell Portability

- macOS `sed` needs an explicit empty backup suffix: `sed -i '' 's/a/b/' file`.
- zsh fails on unmatched globs — quote them: `grep -r --include='*.ts' …`.

### Cookie Banners and Automation

See the rule in `SKILL.md` Step 4 ("rule out automation"). On pages with analytics or Netlify drawer traffic that never settles, navigate with `load` and wait for the element, as with Storybook above. Use a fresh browser context so no stored consent cookie hides the banner.
