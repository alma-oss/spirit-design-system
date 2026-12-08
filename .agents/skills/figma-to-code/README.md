# Figma to Code

**`/spirit:figma-to-code`** converts a Figma design into production React using
[`@alma-oss/spirit-web-react`][web-react].

**Who it's for** — engineers (and AI agents) implementing UI from a Figma node, URL, or selection,
in any repository that uses Spirit.

**What it does** — reads the design via Figma MCP, maps it onto the Spirit Web React API installed in
the target repository, and requires TypeScript, accessibility, and rendered comparison before
treating the work as done.

The skill is repository agnostic. It reads APIs from the installed package in `node_modules` and
falls back to component READMEs on GitHub `main`. When a public component name, prop, default,
export, or composition changes, update the skill in the same change.

## Usage

```text
/spirit:figma-to-code
```

Use when the requested output is React code and a Figma design is available.

Do **not** use this skill for:

| Task                                               | Use instead                                             |
| -------------------------------------------------- | ------------------------------------------------------- |
| Pre-handoff DS review of a Figma frame             | `/spirit:review-figma-design` (if installed)            |
| Authoring or updating Code Connect mappings        | Figma Code Connect docs and `*.figma.tsx` files         |
| Building or editing designs **in** Figma from code | Figma code-to-design workflow                           |
| Vanilla HTML/SCSS with `@alma-oss/spirit-web`      | Component READMEs of the `@alma-oss/spirit-web` package |

Install from [skills.sh][skills-sh]:

```bash
npx skills add https://github.com/alma-oss/spirit-design-system --skill figma-to-code
```

The directory name stays `figma-to-code`; the slash command is `/spirit:figma-to-code`.

## Prerequisites

- **Figma MCP** configured in the agent. A node URL (`fileKey` + `node-id`) or a desktop selection
  the MCP can read. Load the Figma design-to-code skill before `get_design_context` when that skill
  is available.
- **`@alma-oss/spirit-web-react`** installed in the target repository. The skill reads its types,
  implementation, and `DEPRECATIONS.md` from `node_modules`. The skill compares it with the latest
  published version. When the installed major is lower, it warns, suggests upgrading, links the
  migration guide, and still generates code for the installed API.
- A way to run and view the app (dev server, browser or browser automation) for the rendered check.
- Optional: `/spirit:accessibility`. It is the single source of truth for accessibility rules; this
  skill does not copy them. Without it, the skill points the agent to the canonical
  [accessibility patterns][a11y-patterns] and [accessibility checklist][a11y-checklist] on GitHub
  `main` by topic (form labels, personal-data `autoComplete`, conditional `aria-controls`).

## Output

React that uses Spirit components, tokens, and composition contracts supported by the installed
version. The agent must report whether validation was **verified** or **unverified** (and which
gates were skipped).

## Source of Truth

1. Installed package in `node_modules/@alma-oss/spirit-web-react/`: types in `dist/`, default values
   in each component's `dist/components/<Name>/<Name>.js`, then `DEPRECATIONS.md`
2. Component READMEs on GitHub `main` (consumer semantics; installed types win if they disagree)
3. Figma Code Connect (component identity and variants, then normalized to the installed API)
4. Figma design context, variables, and assets (visuals)
5. Product requirements (behavior, copy, routes, accessible names)

Do not keep exhaustive prop tables in this skill. Point to the package files and document only
conversion heuristics that need judgment.

## Maintenance

For Spirit maintainers, when you change a public web-react API that this skill names:

1. Search `.agents/skills/figma-to-code/` for the old name, prop, default, or example.
2. Update `SKILL.md` and the matching file under `references/`.
3. Confirm examples still type-check against current components.
4. Keep paths in the skill relative to the published package (`node_modules/...`) or as GitHub
   `main` links, never relative to the monorepo, so the skill keeps working in other repositories.
   The one exception is the “Inside the Spirit Monorepo” section in `SKILL.md`. It is intentional:
   inside this repository the working tree (`packages/web-react/src`) is the source of truth, even
   when unreleased or not built, while consumers get the version they have installed. Do not merge
   the two behaviors.
5. Do not hard-code a major version in the skill’s version rules. They compare the installed major
   with the latest published one, so a new major needs no edit here.
6. Keep `.claude/skills` as a symlink to `.agents/skills`. Cursor’s copy under
   `.cursor/skills/skills/figma-to-code` must also point at the canonical `.agents` skill — do not
   maintain a second Markdown tree.

See also `/spirit:breaking-change-checklist`.

[a11y-checklist]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-checklist.md
[a11y-patterns]: https://github.com/alma-oss/spirit-design-system/blob/main/.agents/skills/accessibility/references/accessibility-patterns.md
[skills-sh]: https://skills.sh/alma-oss/spirit-design-system/figma-to-code
[web-react]: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web-react
