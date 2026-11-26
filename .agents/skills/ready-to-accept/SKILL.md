---
name: spirit:ready-to-accept
description: >-
  Mark a finished DS Jira issue ready for acceptance — assemble a comment (product manager mention,
  branch README, component preview links, PR), post it through the Atlassian MCP, then transition
  the issue to Done past its quality-gate validator. Use when the user says an issue is finished,
  "ready to accept", "ready for acceptance", or asks to hand it to the product manager, post the
  preview links, or move it to Done.
---

# Ready to Accept

Post a short comment on an implemented DS issue, update any criterion a review changed, and move it to `Done`. The comment is the
mention, the README rendered on the branch, one preview link per implementation the PR touched, and
the PR itself — entry points, not an essay. The PR body already carries the reasoning.

Wherever this skill says "ask the user", use your environment's question tool when it has one, otherwise
plain text, and wait for the answer.

## Principles

- **The mention is always the product manager, or nobody.** Acceptance is their call. The reporter is
  often the designer or engineer who filed the ticket — a different role.
- **Never invent a URL.** Verify each one, or ask for it. An unreachable preview and a 404 are the
  same situation: unproven.
- **Never assert a quality gate you cannot evidence.** PR approvals evidence code review; nothing here
  evidences manual, UX, or accessibility testing.

---

## Workflow

### Step 1: Resolve the Issue, Branch, and PR

The session's git snapshot goes stale — re-read the branch, then find its PR:

```bash
git branch --show-current
gh pr list --head "$(git branch --show-current)" --state all \
  --json number,title,url,files,reviewDecision,state
```

Take the `DS-XXXX` key from the branch name, the commit subjects, or the PR title. No PR means
nothing to accept — stop and say so. Read the issue with
`getJiraIssue` (Atlassian MCP) for `DS-XXXX`. Jira Cloud's `cloudId` is `almacareer.atlassian.net`.
The responsible person usually moves the issue to `Done` — if that is not the user, say so before going on
(see [`references/quality-gates.md`](references/quality-gates.md)).

### Step 2: Reconcile Criteria Changed in Review

A review can settle on a different outcome than a criterion states: moved, narrowed or dropped. Unless the issue
says so, acceptance checks the old wording and fails the agreed work. Read every review thread, resolved ones
included, and the review bodies:

```bash
gh api "repos/alma-oss/spirit-design-system/pulls/<PR>/comments" --paginate \
  --jq '.[] | {id, in_reply_to_id, user: .user.login, body, url: .html_url}'
gh pr view <PR> --json reviews --jq '.reviews[] | {author: .author.login, body}'
```

For each thread where the reviewer and the author agreed on such an outcome, draft the criterion's new wording (for
a dropped criterion, strike it through), followed by "Changed in review: was <old wording>, see <thread link>." Show
every edit, then ask the user to choose: **Update the issue**, **Edit first** or **Skip**. To update, read the
description with `getJiraIssue` (`responseContentFormat: "html"`), change only those criteria, and write it back with
`editJiraIssue` (`contentFormat: "html"`; Markdown drops inline media and mentions). Read it back and check that
everything outside those criteria is unchanged. No such thread → go on.

### Step 3: Resolve the Product Manager

Never carry a name in this skill — a stale username mentions the wrong person silently. Resolve in
order: whoever the user named in the conversation → the DS project lead, the closest API-resolvable
proxy → ask the user to choose, offering the lead as the first option and **No mention** as the
last. When there is no product manager to accept the work, the user picks **No mention** and the
comment opens with the component line, without the mention.

Read the project lead with the MCP operation `listJiraProjects` (via `executeRead`, inputs
`{"query": "DS", "expand": "lead"}`) and take `lead.accountId` and `lead.displayName`. Look up anyone else
with `lookupJiraAccountId`.

The mention is an HTML node that needs a real `accountId` — never an email address, a display name,
or a guessed ID:

```html
<span data-type="mention" data-user-id="<accountId>">@<displayName></span>
```

### Step 4: Collect the Links

| Link               | Shape                                                                                                 | When                             |
| ------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------- |
| README             | `github.com/alma-oss/spirit-design-system/blob/<branch>/packages/<pkg>/…/<Name>/README.md`            | per package the PR touched       |
| Demo (vanilla CSS) | `deploy-preview-<PR>--spirit-design-system.netlify.app/packages/web/src/scss/components/<name>/`      | PR touches `packages/web/`       |
| Demo (React)       | `deploy-preview-<PR>--spirit-design-system.netlify.app/packages/web-react/src/components/<name>/`     | PR touches `packages/web-react/` |
| Storybook          | `deploy-preview-<PR>--spirit-design-system-storybook.netlify.app/?path=/docs/components-<name>--docs` | only if the PR changed a story   |

Component casing is **PascalCase** on GitHub and **lowercase** in preview URLs. Demo paths mirror
source paths because the demo app's Vite root is the repository root (`apps/demo/config/vite/app.ts`);
Storybook paths come from the story's `title` (`Components/<Name>`).

**Storybook is always optional and gated on stories, never on scope** — a link to a page nobody
changed is noise, including on a PR covering both implementations:

```bash
gh pr view <PR> --json files --jq '.files[].path' | grep -E '\.stories\.(ts|tsx)$|\.mdx$' | grep -v '\.figma\.stories\.'
```

`*.figma.stories.tsx` does not count — code-connect mappings are hidden from the production sidebar
(`apps/storybook/main.ts`). **Never link `spirit-design-system-docsite`**: it is a work-in-progress
next-generation docs site, so ignore its Netlify bot comment entirely.

Verify every link before it goes in: the README with
`gh api "repos/alma-oss/spirit-design-system/contents/<path>?ref=<branch>" --jq '.html_url'`, and each
preview by fetching it _and_ by checking the Netlify bot's "Latest commit" matches the branch head —
a stale preview shows the component as it was. If a preview cannot be verified, ask per link whether
to use the derived URL, take one you paste, or drop that bullet.

### Step 5: Draft, Confirm, Post

Show the comment as it will render and as the exact HTML body, and wait for approval. Then post it with
`addOrEditJiraIssueComment` and `contentFormat: "html"` — Jira Cloud stores comments as ADF, so links
and mentions survive only as HTML nodes; the Markdown default drops mentions.

Read the comment back with `listJiraIssueComments` (`responseContentFormat: "html"`) and confirm the
stored body matches what was approved. A wrong comment can be corrected in place by calling
`addOrEditJiraIssueComment` again with its `commentId` and the full corrected body.

### Step 6: Transition to Done

"Ready for acceptance" is the transition named `Done`, targeting status `Done` — there is no status
called "To Accept". Resolve its ID by target status every time, fill the quality gates the validator
demands, and verify the result. Both are in
[`references/quality-gates.md`](references/quality-gates.md) — read it before transitioning.

### Step 7: Report

Give the new status, the comment ID, whom you mentioned and how you resolved them, the criteria changed in
review, which gate statuses you set, which fields you left empty, and any link that went in unverified.
Flag what the accepting party is about to walk into: unanswered reviewer questions, failing checks, an
unmerged base PR.

---

## Comment Template

```html
<p><span data-type="mention" data-user-id="<pm-account-id>">@<pm-name></span> <code><Component></code> (<vanilla CSS|React|vanilla CSS and React>) is ready for acceptance.</p>
<ul>
  <li>Documentation: <a href="<README html_url>"><Component> README on the branch</a></li>
  <li>Demo: <a href="<preview url>"><Component> on the deploy preview</a></li>
  <li>Changed in review: AC<n>, see <a href="<thread url>">the review thread</a></li>
  <li>Pull request: <a href="<PR url>">#<PR></a></li>
</ul>
```

With both implementations in scope, label the bullets so each says what it opens — `Documentation`,
`Documentation (React)`, `Demo (vanilla CSS)`, `Demo (React)`, `Storybook`, `Pull request` — rather
than several bullets all reading "Demo". Add one `Changed in review` bullet per criterion updated in Step 2,
and none when nothing changed. With **No mention**, drop the mention span and keep the rest.
Use plain `<a href>` links, not smart-link cards, so the anchor text stays readable in the sentence.

---

## Good vs Bad Examples

|                                | Description                                                                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| ❌ **README in the PR**        | A `pull/<PR>/files#diff-…` link — a diff view, not the rendered documentation that gets reviewed.                                  |
| ❌ **Unverified preview link** | Pasting a derived URL after every fetch returned `000`, without saying it is unverified. No network proves nothing about the path. |
| ❌ **Storybook by scope**      | A Storybook link because the issue involves React, on a PR that touched no story.                                                  |
| ❌ **Markdown comment**        | A comment posted with the default Markdown format — a `@name` stays literal text and notifies nobody.                              |
| ❌ **Guessed account ID**      | A mention built from an email or a remembered ID. Resolve it with `listJiraProjects` or `lookupJiraAccountId`.                     |
| ❌ **Silent scope change**     | Handing over an issue whose criterion still names what a review thread agreed to change. Update it in Step 2.                      |
| ❌ **Asserting a gate**        | Setting `Manual tests status = Passed` because the transition refused to go through otherwise. Ask instead.                        |
