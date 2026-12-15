# CV editing contract for agents

This directory is an isolated bilingual CV renderer. For ordinary résumé updates, edit only
`content.js`. Do not modify `index.html`, `render.js`, `styles.css`, `embed.js`, the parent
portfolio, or the iframe message protocol unless the user explicitly requests a structural or
design change.

Mentor identity is intentionally shared with the portfolio and lives in `../mentors/content.js`.
It is hidden in mobile/screen CV rendering and appears only in the A4 print composition. Follow
`../mentors/AGENTS.md` when the user explicitly asks to replace those two mentor records.

## Content rules

- Use verified facts supplied by the user or already present in the repository.
- Never infer employers, dates, education, certifications, contact details, or proficiency levels.
- Keep `en` and `pt-BR` structurally aligned. Translate meaning; do not invent different claims.
- Preserve every key and value type documented in
  `../docs/cv-fields.md` and the `cv://schema` MCP resource.
- Keep verification and confidentiality status in the footnote. The portfolio intentionally does
  not render a prominent status banner.
- Public URLs must use HTTPS.

## Required workflow

1. Follow `../docs/cv-editor.md` and use the project-local `portfolio-cv` MCP editor on explicit
   user intent, or edit `content.js` only. Read the full bilingual content and schema first.
2. Run `npm run test:unit` from the repository root.
3. Export each changed language with `npm run cv:export -- --lang en` and/or `--lang pt-BR`.
4. Inspect the reported PDF and `/tmp/*-preview-*.png`; confirm one or two A4 pages with no clipping and no entry split across the page break.
5. Run `npm test` before handing off a publishable change.

The export command rejects destinations outside `/tmp` by design.

## Private companion repository

If `../../cv2` exists locally, read its `AGENTS.md` before writing CV text, and record any
removed or rewritten content in `../../cv2/removed.md` before deleting it here.
