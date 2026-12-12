# Choose the lightest setup that works

1. **An agent with web access.** Send the [repository](https://github.com/opo1-com/bison-design) and a short brief. A reader with narrow browsing support can fetch the [one-file guide](https://raw.githubusercontent.com/opo1-com/bison-design/main/DESIGN.md). Confirm it can actually retrieve the artwork. Some tools can read a page but cannot download binaries.
2. **An upload-only tool.** Use the portable skill ZIP, or download the source ZIP and extract `skills/bison-design`. If archives are unsupported, attach DESIGN.md, the relevant reference, one approved SVG or PNG and the needed font. A text-only agent can plan the layout and write the content. Its output still needs a layout tool to place the actual mark.
3. **A project that uses the kit repeatedly.** Copy the entire skill folder to one appropriate project directory below. It must end with `bison-design/SKILL.md`. Avoid duplicate installations. Start a fresh session if the skill has not appeared. Project policies can disable discovery.

| Tool | Project path | How to request it |
|---|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `.agents/skills/bison-design/` | `$bison-design` followed by the brief |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/bison-design/` | `/bison-design` followed by the brief |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | `.github/skills/bison-design/` | Request Bison work and name the skill |
| Other tools | Use the supported Agent Skills directory or attach the files. | Ask the agent to read SKILL.md and use local references. |

## Optional local installer

From a checkout with Node 20 or later, choose a *destination project* that already exists. For example:

```sh
node scripts/install.mjs codex /absolute/path/to/project
```

Replace `codex` with `claude` or `copilot` as needed. This copies one project-local folder, runs no third-party setup and refuses to overwrite an existing copy. For updates preserve previous work outside discovery paths, then install the reviewed version. To roll back move the new copy outside the discovery path and restore the previous directory.

## Check discovery

Ask for “a Bison PDF comparing the fictional 4, 8 and 12 session windows.” Expect the complete Bison Financial Solutions logo, 9, 17 and 24 points, a static comparison and a fictional-data label. If the agent cannot identify the actual file used, provide the portable folder directly.

Do not send the private brand book, client data, login details or internal briefs to public tools. Use approved material for the specific task.
