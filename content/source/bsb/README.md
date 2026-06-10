# BSB Source Corpus

This directory is generated from the official Berean Standard Bible USJ download:

- Download page: https://berean.bible/downloads.htm
- USJ archive: https://bereanbible.com/bsb_usj.zip
- Terms: https://berean.bible/terms.htm

The BSB text is public domain. The importer normalizes the official USJ files into one JSON file per Protestant-canon book and omits footnotes/cross-references from verse body text.

Run:

```sh
npm run import-bsb
npm run validate-corpus
```
