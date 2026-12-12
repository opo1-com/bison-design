# Browser proof for a local page

Capture the real page, plus one state after using its main action. Check narrow phone, typical phone, tablet and desktop. Review the images, including the bottom of a long page. Compare the first viewport across widths. Verify the logo and headline are intact, that the action makes sense, and that a person can actually perform it with the keyboard. Give readers a static equivalent where needed.

To automate initial captures in a project with Node 20+ and Playwright for Node available, point this command at your own trusted HTML. Choose a fresh output directory outside the skill and repository.

```sh
node scripts/proof.cjs /path/to/page.html /path/to/new-proof-folder
```

Run from the skill folder. The script can also resolve Playwright from the current project. Use the Playwright Chromium installation or set BISON_BROWSER=chrome for installed Chrome. It runs the page's own JavaScript in a fresh browser context with HTTP(S) requests blocked. Use local assets. This is a convenience for your own work, no security sandbox. No browser or Node available? Inspect the same views with your ordinary preview tool. Tests for a live app, forms, links and actual browser interactions remain separate.

Read the JSON findings and open the screenshots. Exit code 1 means a measured failure, 2 means an execution problem. Notes require judgment. A pass cannot establish visual quality, contrast on imagery, correct glyphs, assistive technology support or copy approval.

## Optional second opinion

If your project already has the Impeccable CLI, run `impeccable detect --json /path/to/page.html` and inspect each distinct finding. The reviewed version was 4.13.11. Its detector can flag legitimate color ramps or an outer section that delegates spacing to an inner container. Compare to the actual render and [identity guide](identity.md). Keep a justified exception, fix a real issue, and record any uncertainty. Do not disable rules globally or change the brand to clear an advisory. Use the [manual review](review.md) for final judgment.
