# Bison Design

A portable brand kit for Bison Financial Solutions. Give it to a designer or an AI agent to build a landing page, PDF, campaign or product concept in English or Persian.

![Bison chart study. One shared high and three ranges shown through different compositions. All values are fictional.](docs/directions.png)

## Give an agent one link

Copy this request and replace the words in brackets.

> Use https://github.com/opo1-com/bison-design as the Bison brand kit. Read DESIGN.md and skills/bison-design/SKILL.md, then use the relevant references and original assets. Create [deliverable] for [reader] in [language]. The reader should [action]. Use [evidence]. Consider three different compositions, choose the strongest and deliver it with editable source. Check the actual output. Flag anything you could not verify.

For a reader that can fetch only one file, send the **[plain text design guide](https://raw.githubusercontent.com/opo1-com/bison-design/main/DESIGN.md)**. If it cannot open GitHub, [download the repository ZIP](https://github.com/opo1-com/bison-design/archive/refs/heads/main.zip) and attach the `skills/bison-design` folder or its contents. A URL by itself does not install a skill or give an agent file access.

## Choose a path

| Who | Start here |
|---|---|
| Designer | [Visual rules](skills/bison-design/references/identity.md) · [Original lockups](skills/bison-design/assets/logos/) · [Fonts](skills/bison-design/assets/fonts/) · [Color tokens](skills/bison-design/assets/bison.tokens.json) |
| Campaign lead | [Creative direction](skills/bison-design/references/art-direction.md) · [Example prompts](docs/PLAYBOOK.md) · [Review](skills/bison-design/references/review.md) |
| AI agent | [SKILL.md](skills/bison-design/SKILL.md) · [Language](skills/bison-design/references/persian.md) · [Task routes](skills/bison-design/registry/routes.json) |
| Developer | [Project setup](docs/SETUP.md) · [CSS](skills/bison-design/assets/bison.css) · [Tokens](skills/bison-design/assets/tokens.json) · [Checks](docs/MAINTAIN.md) |
| Reviewer | [What informed the kit](docs/RESEARCH.md) · [Verification](docs/VERIFICATION.md) · [Scope](LICENSE.md) |

## Try one example

Download the files. Open `skills/bison-design/catalogue/index.html` locally to compare the three directions, preview complete lockups and inspect the palette. Open `skills/bison-design/assets/example.html` to change the time window and print an A4 handout. The [PDF sample](docs/chart-study.pdf) is a static export. The study uses fictional data and describes no live service.

The reusable set includes five full logo variants in SVG and PNG, Space Grotesk in web and print formats, English and Persian guidance, and medium-specific checks. The original book, internal strategy and full Peyda font are excluded. Exact Persian production needs a licensed copy of Peyda.

This is the public edition, **1.1.0**. See [usage and attribution](LICENSE.md). Downloading artwork does not confer endorsement or rights to impersonate Bison.
