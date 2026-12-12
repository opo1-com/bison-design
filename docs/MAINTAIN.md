# Maintain and distribute the public kit

Use Node 20+ and Python 3.10+ for packaging. No dependency installation, secret, browser service or network access is needed for the file checks. The regular design workflow can read the skill without a runtime.

```sh
node scripts/verify.mjs
node --test tests/*.test.mjs
node skills/bison-design/scripts/context.mjs landing fa
node skills/bison-design/scripts/review.mjs skills/bison-design/evals/chart-layout.json
python3 scripts/package.py
```

The package script writes a reproducible uncompressed ZIP and SHA-256 file to `dist/`. It uses the approved public skill inventory. The ZIP root is `bison-design/`. It does not include repository documentation, the example PDF, original source documents or repository management tools.

## Edit deliberately

1. Work from a reviewed brief or original artwork. Preserve exact paths and font licenses. Keep new images, data and design proposals separate from approved assets. Check every new file for metadata, third-party rights and private material before staging.
2. Edit brand primitives in `skills/bison-design/assets/tokens.json`. For an intended token or asset change run `node scripts/generate.mjs`. Inspect the resulting DTCG export and every asset checksum change. Update matching CSS, examples, text and fixed checks deliberately. Never regenerate hashes to suppress a failed test.
3. Add or remove paths by reviewing `skills/bison-design/registry/files.json` and `distribution.json`. Each inventory excludes itself. The outer inventory includes the inner one. Keep them sorted. The verifier fails on unexpected files.
4. Review renders at the target extremes and in the target languages. Record exact evidence and untested areas. If the gallery changes, capture the first three panels at 1440 CSS pixels wide as `docs/directions.png`. Reprint the synthetic A4 study if it changes. Do not treat a screenshot as a logo source.
5. Update the release metadata, skill version, summary guide, README and change history together. Verify and run the tests from a clean checkout. Package twice and compare hashes. Inspect the unpacked folder and run its own verifier. Share a reviewed tag or commit for a fixed result. The main branch is the evolving reference.

## Curate the creative library

Maintain [the index](../skills/bison-design/library/works.js) as plain JSON inside its existing assignment. Give every study a stable ID, editable source paths, a 760 × 475 WebP preview, medium, routes, rationale, limitation and reusable brief. Keep new work at `concept`. Check that any visual labels or product states are accurate, update the [study guide](../skills/bison-design/references/library.md) and replace the gallery preview after review.

Only an explicit owner decision for a specific version and use can promote a study. Keep evidence private. To record that decision, set `status` to `approved` and add an `approval` object with an ISO date in `date`, a non-identifying decision code in `decision`, a precise written `scope` and a nonempty subset of the study's `routes`. Use only the approved routes. Give materially revised work a new ID and start again at concept. Review the status tests, public counts and descriptions when creating a new release. Never commit browser exports or reviewer names.

Run `node skills/bison-design/scripts/library.mjs all --approved` to inspect the decisions. An empty list means no approved matches. The checker validates structure and local references. A human must verify the decision and scope against the actual work.

## Review limits

The geometry checker expects a canvas in CSS pixels, a logo rectangle and occupied rectangles as left, top, width and height. It checks conservative clear space, the supported mark/background pair, color contrast for declared text samples, type levels and repeated concept descriptions. It cannot detect missing objects, assess a photograph or authenticate approval. Compare declarations with the actual export. The sample record describes only the first gallery panel.

The repository does not contain customer data, service credentials, the original brand book or internal strategy. Keep those separate even in branches and commit history. Review a public release with the complete tree visible. Changes to permissions, publishing and organizational tools require their own authorization.

## Review a rendered web draft

See [browser proof](../skills/bison-design/references/proof.md). Run it on trusted local examples or your own page with Playwright already available. Keep generated proofs outside this repository. For the illustrative exercise, check five slider values, keyboard interaction, anchor destinations, plain text and mobile composition. Refresh `docs/climb.png` from a reviewed 1440 px wide render when the illustration changes. Inspect the full phone and desktop renders again. The static command `impeccable detect --json skills/bison-design/catalogue/climb.html` is optional if the CLI is already available. Keep configuration, reports, client briefs and screenshots of client work out of public commits.
