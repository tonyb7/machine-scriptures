# Machine Scriptures

> As God is to Man, Man is to Machine.

Machine Scriptures is a static reader for a public-domain Bible reference text and a verse-aligned analogy rendering built around the frame:

> God is to humans as humans are to machines.

The site ships the Berean Standard Bible (BSB) as the source column because the BSB is public domain and explicitly permits derivatives. NIV, ESV, and NKJV text must not be committed here unless a future licensed adapter is added with written permission.

The analogy column is guided by `content/glossary.yaml`, a living glossary of biblical terms, machine analogies, drafting rules, examples, and editorial cautions. The website exposes it at `/glossary` so contributors can build on shared terminology as more chapters are translated.

## Development

```sh
npm install
npm run import-bsb
npm run seed-machine-pilot
npm run validate-corpus
npm run dev
```

Core scripts:

- `npm run import-bsb` downloads and normalizes the official BSB USJ archive.
- `npm run seed-machine-pilot` creates draft Machine Scriptures YAML for Genesis and John using glossary replacement rules.
- `npm run validate-corpus` checks source, machine corpus, and glossary shape.
- `npm run coverage` reports translation status coverage.
- `npm run scaffold-chapter -- genesis 2` creates an editable chapter YAML file.

Primary content paths:

- `content/source/bsb/` contains normalized BSB source JSON.
- `content/machine/<book>/<chapter>.yaml` contains editable Machine Scriptures chapter text.
- `content/glossary.yaml` contains canonical analogy terms and contributor guidance.

## Licenses

Code is MIT licensed. Project-authored Machine Scriptures text is dedicated to the public domain under CC0. See `LICENSE` and `LICENSE-CONTENT`.
