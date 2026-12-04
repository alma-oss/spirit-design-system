---
name: spirit:atomic-commits
description: >-
  Create clean, atomic git commits following Spirit's commit message conventions. Splits a mixed
  working tree into one logical commit per change via hunk-level staging, then commits each
  through git hooks. Use whenever the user asks to commit, "commit my changes", "make a commit",
  "commit this", or "commit my work".
---

# Atomic Commits

Turn a working tree into a clean series of **atomic commits** — each commit one logical,
self-contained change, formatted per [Git Workflow Guidelines][git-workflow]. Stage at hunk
granularity, then commit through the normal `git` path so hooks (commitlint, etc.) run.

## Principles

- **One commit = one logical change.** A reviewer should be able to understand and, if needed,
  revert a single commit in isolation.
- **Stage at hunk granularity.** Never `git add -A` or `git add .` blindly when the tree mixes
  unrelated changes — pick exactly the hunks that belong together.
- **Follow [Git Workflow Guidelines][git-workflow] for message format.** Lowercase
  `type(scope): description #DS-XXXX`, component names in backticks, imperative mood, no period.
- **Body explains _why_, not _what_.** The diff already shows what changed. Use a `  -` dashed
  list (two-space indent, lowercase text) when the reasoning isn't obvious from the subject alone.
- **Validate messages against the project's commit rules before committing.** If the project has a
  commitlint configuration, every drafted message must pass it — see "Validate Each Message" in
  Step 4. Never copy its limits into the draft from memory; the configuration is the source of truth.
- **Commit with `git`, never bypass hooks.** Do not use `--no-verify` or similar.
- **No AI attribution.** Do not add "Generated with Claude Code", `Co-authored-by`, or similar
  trailers.
- **Pushing is out of scope.** Stop after committing unless the user explicitly asked to push.
- **Interactive confirmation.** Wherever this skill says to confirm something with the user, use
  the agent's native tool for asking questions with selectable options; if the agent has no such
  tool, ask a plain question listing the options (e.g. numbered) and wait for the reply before
  proceeding.
- **Ask before committing.** Always confirm the plan with the user before creating any commit.
  Ask new-commit-or-`--fixup` (and which hash) per [Fixup Commits][fixup-commits] only when the
  branch already has commits that could be fixed up — otherwise every group is a new commit and
  there is nothing to ask.

## Workflow

### Step 1: Check Prerequisites

`git-surgeon` staging is non-interactive, which is what makes hunk-level splitting reliable for
an agent — `git add -p` is interactive and cannot be driven this way. Check whether it's
installed:

```bash
command -v git-surgeon
```

- **Available:** use it for all staging in this workflow (Steps 2 and 6).
- **Not available:** tell the user it's missing and offer to install it before continuing —
  interactive confirmation with options **Install now** / **Continue without it**:

  ```bash
  brew install raine/git-surgeon/git-surgeon
  ```

  On a non-Homebrew platform, point the user to a pinned, checksummed release from
  <https://github.com/raine/git-surgeon/releases> instead of piping the `main` branch's install
  script into a shell — that script's contents aren't pinned or verified.

  If the user chooses to continue without it, fall back to **file-level** grouping only
  (`git add <path>` per group) — do not attempt to split a single file's changes across multiple
  commits without `git-surgeon`, since there is no non-interactive way to do that safely.

### Step 2: Survey the Changes

```bash
git status
git diff              # unstaged changes
git diff --staged     # already-staged changes, if any
```

With `git-surgeon` available, prefer it for hunk-level IDs instead of raw diffs:

```bash
git-surgeon hunks
git-surgeon hunks --staged
```

### Step 3: Group Hunks Into Atomic Units

Cluster the hunks by logical change, similar to branch naming types — e.g. build, chore, feat, … or unrelated changes that happened to be in the tree. Inspect anything ambiguous:

```bash
git-surgeon show <id>    # full diff for one hunk, lines numbered for partial staging
```

A single file often spans multiple commits; a single commit often spans multiple files. Group by
intent, not by file.

### Step 4: Confirm the Jira Issue ID and Draft a Message Per Group

If a Jira issue ID (`DS-XXXX`) hasn't already been given in the conversation, ask for it — see
[Before Committing][git-workflow-before-committing]. Draft one commit message per group following
[Git Workflow Guidelines][git-workflow]:

```text
type(scope): description #DS-XXXX

  - why this change was needed, lowercase, wrapped at ~72 chars
  - another point, if needed
```

Omit the body for trivial commits (e.g. `chore(deps): bump lerna to 8.1.0`).

#### Validate Each Message

A commit-msg hook only reports a problem when the commit is created, and CI reports it after the
push. Check every drafted message first, so the user only ever sees messages that will pass.

1. Look for a commitlint configuration: `commitlint.config.*`, `.commitlintrc*`, or a `commitlint`
   key in `package.json`. If there is none, skip this section.
2. Run the project's own commitlint on each message through the package runner the project
   uses — the one its lockfile and instructions call for (`yarn commitlint` in this repository;
   never switch to `npx` or `pnpm` where the project forbids them). Pass the message through a
   quoted heredoc so the shell does not expand backticks or `$` in it, and read it from stdin:

   ```bash
   <runner> commitlint <<'COMMIT_MESSAGE'
   <commit message>
   COMMIT_MESSAGE
   ```

3. On a failure, fix the message and run it again until it is clean. Typical causes are a header or
   body line over the length limit, an unknown scope or type, or a malformed issue reference.
   Never loosen the configuration or skip the check to make a message pass.
4. Validate again every message the user changes in Step 5 ("Edit first"), before committing it.

### Step 5: Confirm the Plan

First find the commits a fixup could target — only those on the current branch that are not yet
on the base branch. Identify the base branch (`main`, or the release branch the branch was created
from) and substitute it for `<base>`:

```bash
git log --oneline <base>..HEAD
```

- **No commits listed** (a fresh branch, or you are on `main` itself): there is nothing to fix
  up. Make every group a **new commit**, skip the new-commit-or-fixup question entirely, and go
  straight to the plan confirmation below.
- **Commits listed:** collect, for **each** group, whether it should be a **new commit** or a
  **fixup** of one of them — one interactive confirmation per group (options: **New commit** /
  **Fixup into `<hash>`** — list the relevant hash(es) from the log above as separate options so
  the user picks the hash directly, rather than typing it as free text).

Then present an interactive confirmation with the full plan — groups → hunk IDs → messages →
mode/hash per group (only when there was a choice) — before touching git. If the native tool
supports a preview or detail field, put the complete plan there; otherwise print the plan in the
question text itself:

- **Apply it** (preview: the full grouping + messages, plus mode/hash per group when fixups were
  possible) — create the commits as proposed.
- **Edit first** — user adjusts grouping, wording, or (when applicable) mode/hash. Validate every
  changed message again ("Validate Each Message"), then re-confirm.
- **Discard** — make no commits.

### Step 6: Commit Each Group

Commit in dependency order (e.g. the change before the test that exercises it). For each group:

```bash
git-surgeon stage <id1> <id2> ...        # or <id>:5-30 to stage only part of a hunk
# without git-surgeon: git add <path> ... (whole files only, per Step 1)
TMPFILE=$(mktemp /tmp/commit-msg.XXXXXX)
cat > "$TMPFILE" <<'COMMIT_MESSAGE'
<commit message>
COMMIT_MESSAGE
git commit -F "$TMPFILE"                 # or: git commit --fixup <hash> for a fixup
rm -f "$TMPFILE"
```

> Stage with `git-surgeon` (or `git add`), commit with `git` — not `git-surgeon commit`. This
> keeps commit-msg hooks in the loop and supports multi-line bodies via the tempfile.

Squashing is out of scope for this skill — leave fixup commits as-is once created. Per
[Fixup Commits][fixup-commits], `git rebase -i --autosquash` runs later, right before merge, not
as part of this workflow; never run it here unless the user explicitly asks for it.

After all groups are committed, verify:

```bash
git log --oneline -n <count>
git status               # should be clean, or hold only intentionally-deferred hunks
```

If the project has a commitlint configuration, also lint the whole branch, using the script the
project provides for it (look for one in `package.json`, e.g. `lint:commit`) or
`<runner> commitlint --from <base>`. This catches earlier commits on the branch as well.

[fixup-commits]: ../../instructions/git-workflow.md#fixup-commits
[git-workflow]: ../../instructions/git-workflow.md
[git-workflow-before-committing]: ../../instructions/git-workflow.md#before-committing
