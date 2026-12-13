# The profile moves into this site

Spec Section 3 had two sites: the career profile at licanhuadev.github.io/profile and this journey, linking to each other. The profile now lives here at `/profile/` (spec #15). One typed data file in the JSON Resume shape is its only source, and it feeds the page, `/profile.json`, `/profile.md`, `/llms.txt` and the page's `ProfilePage` JSON-LD.

Why: recruiters see the career and the restart in one place, AI agents get one machine-readable profile instead of scraping hand-written HTML, and the facts are kept in one file instead of three. The profile was copied in once; this repo reads no other repo at build time or in CI. The old site is left untouched.

The profile type has no email or phone field, and the built-site test fails on anything shaped like either in the profile and demo outputs.

## Considered options

- **Keep two sites:** two copies of the facts, and no structured data unless the old site is rebuilt too.
- **Build from the private job-search repo:** one source, but a cross-repo dependency, a token in CI, and a file that holds contact details.
- **One data file in this repo (chosen):** no dependencies, typed, and every output generated from it.
