# OpenLISEM website — TODO

Pending tasks and ideas collected during the redesign work.
Last updated: 2026-12-21.

## Quick fixes

- [ ] **Duplicate permalinks in `_docs/examples/`**: 8 files (vectors.md, tables.md,
  web.md, rigidbody.md, photogrammetry.md, slopestability.md, hyperspectral.md,
  linearalgebra.md) all declare `permalink: /lisem/webdata/`, so only one of them
  is reachable on the live site. Give each example page its own permalink and
  update the `_data/docs.yml` navigation accordingly. (The search index already
  deduplicates by URL, so search results are not affected.)

## Commit pending work (branch `redesign`)

- [x] Committed: full-text Lunr search (`assets/search.json`,
  `assets/js/main.js`, new `assets/js/lunr.min.js`), search dropdown styling
  (`_sass/_typeahead.scss`, `assets/css/main.scss`), cache-busting of JS/CSS
  (`_includes/head.html`, `_includes/js_files.html`), ReadTheDocs search form
  (`_pages/docs.md`), navbar search box (`_includes/topnav.html`).

## Planned design work

- [ ] New bottom bar with the GitHub button (use `git_address` from `_config.yml`);
  optionally a YouTube link (`youtube_address` is currently commented out in
  `_config.yml`).
- [ ] Continue the main page redesign.

## Search — optional improvements

- [ ] **Split search between OpenLISEM and the LISEM parts (later stage)**:
  separate the search functionality so OpenLISEM content and the different
  LISEM parts of the website (e.g. the LISEM / LISEM Hazard docs under `/lisem/`)
  each search their own area — e.g. per-section search boxes or scoped indexes
  instead of one shared index.
- [ ] Lazy-load `search.json` on first focus/click in the search box (currently
  ~100 KB is loaded on every page).
- [ ] `assets/js/typeahead.bundle.min.js` still bundles Bloodhound, which
  `main.js` no longer uses — could be slimmed down.

## Site config

- [ ] Consider uncommenting `url: "https://lisemmodel.com"` in `_config.yml` so
  JSON-LD / canonical / sitemap URLs become absolute (they are relative while
  `url` is empty).
- [ ] `.github/workflows/` exists on `main` but not on `redesign` — check the CI
  workflow before merging `redesign` back into `main`.

## Done (for reference)

- [x] Logo filename case mismatch fixed — `_config.yml` `logo:` now points to the
  lowercase `openLisem.png`, matching the file on disk and the other references
- [x] Favicon and logo rebrand to the openLISEM icon (commit `cfe54db`)
- [x] Full-text search over all collections with Lunr.js (title-boosted, prefix matching)
- [x] ReadTheDocs search link-out form on the `/docs/` page
- [x] Search dropdown styling (previously unstyled/transparent) + automatic
  cache-busting of JS/CSS via build-timestamped URLs
