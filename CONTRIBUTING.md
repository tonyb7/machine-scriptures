# Contributing

Machine Scriptures is designed around small chapter-level pull requests.

## Editing a Chapter

1. Run `npm run scaffold-chapter -- <book-slug> <chapter>`.
2. Edit `content/machine/<book-slug>/<chapter>.yaml`.
3. Keep every verse number aligned to the BSB source.
4. Check `content/glossary.yaml` before adding or changing major analogy terms.
5. Use one of these statuses:
   - `pending`: no analogy text yet.
   - `draft`: first pass, needs review.
   - `reviewed`: checked by another contributor.
   - `approved`: accepted editorial text.
6. Run `npm run validate-corpus` and `npm run coverage`.

## Editing the Glossary

Use `content/glossary.yaml` for recurring biblical terms and analogy decisions. Add or update a glossary entry when a chapter introduces a major term, a new analogy, a better machine vocabulary choice, or an editorial caution contributors should remember.

Glossary entries should include the biblical sense, primary analogy, acceptable machine terms, usage guidance, avoid notes, examples, and related terms. Keep replacement rules conservative; they seed drafts but do not replace human review.

## Text License

By contributing Machine Scriptures text, you agree to dedicate that contribution to the public domain under CC0. This keeps the analogy corpus freely reusable and compatible with the public-domain BSB source.

## Proprietary Bible Texts

Do not add NIV, ESV, NKJV, or other proprietary full-corpus Bible text to this repository. Those translations require permission for this kind of full-Bible public website and derivative rendering.
