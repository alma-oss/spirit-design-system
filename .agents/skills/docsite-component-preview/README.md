# Docsite Component Preview

Workflow for adding or changing the picture on a component card in the Spirit docsite.

## Usage

```text
/spirit:docsite-component-preview
```

Use when you need to:

- Add a card preview for a component on `/components`
- Leave a component on the placeholder because it has no illustration

## What It Covers

1. An SVG in `apps/docsite/public/component-illustrations/<slug>.svg`
2. No registration: the catalog reads the directory and matches the file name to the component slug
3. The category of a new component via `metadata.group` in `docs/components/<id>/<Name>.dsds.yaml` (declared in `docs/spirit.dsds.yaml`)
4. No file for a card that stays a placeholder
5. Leaving `preview.html` and `compilePreview.ts` for the detail Web Preview
6. Leaving the illustration `inert`

## Output

An SVG named after the component slug, or nothing for a placeholder.

## Check

Open `/components` and find the card. Run `yarn workspace @alma-oss/spirit-docsite test`. `componentsCatalogRepository.test.ts`
fails when an illustration file is not named after an existing component slug, and
`componentCategoriesRepository.test.ts` fails when a component has no category.
