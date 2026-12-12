# Using AI with a brand kit

Research and implementation notes · 12 December 2026 · Public edition

## Recommendation

Start with the brand files, an actual reader problem and one piece of evidence. Use AI to explore multiple ways of making that evidence understandable, then to implement and test the best one. Keep new visual conventions provisional until designers have seen them work on more than one real brief.

Giving the agent another large style prompt introduces competing defaults. A smaller set of task instructions lets a designer keep control over the image, composition and reason for each choice. This kit borrows techniques from public projects without importing their presets, extensions or dependencies.

## What teams do with AI

| Evidence | Lesson for a Bison team | Where this appears |
|---|---|---|
| [Webflow's design team](https://webflow.com/blog/inside-webflows-ai-powered-product-design-team) describes moving from static exploration to working prototypes with real interaction states. | Test an actual behavior early. A changing time window can teach something a static device mockup cannot. | [Interactive exercise](../skills/bison-design/assets/example.html) |
| [Carrefour's case study](https://www.figma.com/customers/how-carrefour-leveraged-ai-to-drive-design-delivery/) describes comparing design patterns and connecting prototyping to its Marcel system. | Keep the facts fixed while comparing structures. Give the agent actual brand assets and explain when each is appropriate. | [Three studies](directions.png) and [asset registry](../skills/bison-design/registry/assets.json) |
| [Figma's workflow examples](https://www.figma.com/blog/4-new-ways-to-go-from-idea-to-product-with-ai-tools/) show realistic simulated tasks and variation inside a design system. | Supply realistic test states and clear boundaries between teaching data and verified product behavior. | [Product guidance](../skills/bison-design/references/product.md) |
| [Vercel's design-system prototyping work](https://vercel.com/blog/ai-powered-prototyping-with-design-systems) shows how a registry can distribute actual components and context. | Reuse approved components once they exist. Until then, distribute exact artwork, design values and examples with clear status. | [Handoff procedure](../skills/bison-design/references/handoff.md) |

These are published accounts of individual teams. They are useful design precedents. They do not establish that a particular layout, workflow or conversion rate will work for Bison.

## Which GitHub methods are worth using?

| Project | Use | Boundary |
|---|---|---|
| [Impeccable](https://github.com/pbakaus/impeccable) | Separate a visual critique from technical checks. Ask for a focused review of one section and a ranked list of visible problems. | The optional source detector was tested separately. Preserve approved ramps, inspect the render and keep Bison’s typography. No hooks are installed. |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Make reference choices explicit, assign imagery a concrete role and inspect the real browser render. | Some projects need no photography or animated introduction. PDFs and dense charts have their own constraints. |
| [Anthropic Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Commit to a subject-specific idea and deliberate type hierarchy. | Never replace prescribed assets to appear more distinctive. |
| [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md) | Pair a compact in-file token summary with human design reasoning. | [DESIGN.md](../DESIGN.md) is the one-link entry. Full print values, RTL and exceptions remain in the portable skill. No product-specific import certification is implied. |
| [Observable Plot](https://github.com/observablehq/plot) and [pointer interactions](https://observablehq.com/plot/interactions/pointer) | Consider for denser, custom analytical views when the project needs a plotting library. Provide direct labels and keyboard and static equivalents. | The included small example uses plain HTML, CSS and JavaScript. No runtime dependency is needed. |
| [shadcn registry example](https://github.com/shadcn-ui/registry-template) | Consider an actual component registry once a team has approved reusable patterns, owners and a target framework. | The brand guide alone cannot specify a released React or native product system. |

## Distribution choices

- [Agent Skills](https://agentskills.io/specification) supports a short entry with selectively loaded resources. The complete directory is portable and works as readable files without scripts. [Setup](SETUP.md) links to each platform's actual discovery documentation.
- The [Design Tokens Community Group format](https://www.designtokens.org/tr/2025.10/format/) informs the separate color export. RGB components use a normalized sRGB representation. The richer JSON retains names, proportions, print references and language rules. No live design-tool sync is implied.
- The [W3C text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) informs checks for foreground text. Use the unrounded ratio. Logos are evaluated separately for brand integrity and real legibility. [W3C bidirectional guidance](https://www.w3.org/International/questions/qa-html-dir) informs the independent language and direction attributes for Persian.
- A [public GitHub repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories) makes a URL usable without a collaborator invitation. Browsing, binary download, installation and native font support remain separate capabilities. The ZIP and one-file paths cover common gaps.

## Evaluate the creative work

Use two or three genuinely different treatments for the same real brief. Keep the offer, audience and traffic source comparable. Show the first screen briefly to readers unfamiliar with the project. Ask what it offers, how they know and what they would do. Check whether anyone mistook a fictional range for profit. For Persian, include a fluent reader who has not seen the English brief.

Agree on a primary outcome before comparing variants. For a lesson, a useful measure is whether a reader can correctly explain what changed. For a registration page, completed eligible registrations can matter more than button clicks. Record device, direction, language, completion, serious misunderstandings and the evidence that justified retaining the design. Do not claim a winner from a visual critique or a tiny convenience sample. Keep a small library of successful and rejected examples with dates and reasons.

The designer's judgment is especially important at the beginning and end. Select a meaningful problem, then inspect whether the real output explains it faithfully. The middle work of variants, responsive composition, export checks and repeatable calculations is well suited to an agent.

## Practical result from a second review

A trial used the [Impeccable detector](https://github.com/pbakaus/impeccable) at version 4.13.11 against the existing chart exercise. A local source scan produced four flags. Two proposed color exceptions were already part of the book's numbered ramps (#839D93 and #C8E9D5). The outer section delegated horizontal spacing to an inner wrapper. A repeating background drew the chart's grid. Changing the approved colors or deleting those lines to improve a detector result would have made this a worse test. Review the actual artifact before acting.

The [Taste Skill](https://github.com/Leonxlnx/taste-skill) emphasis on browser review is useful. We kept the browser test separate from the design style. No requirement for entrance motion, photographic imagery or a fixed section height is added to Bison. A good printable report and a good web page should still make different compositional choices.

In a limited independent test, two agents given the same fictional workshop brief chose a worksheet and pencil next to a headline on a green field. The revision made the chart labels clearer, but reinforced a common arrangement. The [new comparison step](../skills/bison-design/references/studio.md) therefore asks the designer to test a competing reading order before choosing. These are individual trials and do not quantify creative quality or predict a conversion improvement.
