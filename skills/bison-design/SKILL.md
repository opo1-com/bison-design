---
name: bison-design
description: Create, redesign, write or review Bison Financial Solutions (Bison, BISON, بایسون) landing pages, product UI, PDF reports, decks, campaigns, ads, images, video, email, social and brand copy in English or Persian. Use for requests like “make a Bison landing page” and “a PDF for bison”. Skip unrelated wildlife, software or other companies.
metadata:
  version: "1.3.0"
---

# Bison Financial Solutions

Start from the user's brief. Apply the identity to the requested format, even if the brief only says “Bison”. The original November 2026 brand book is held separately. The [coverage map](registry/coverage.json) distinguishes public design guidance from omitted material across 58 pages. Its examples cannot verify current services, rights or performance.

## Start the work

1. Identify the reader, the action, the specific thing they need to understand and the evidence supplied. Keep unknown facts visible. Use clearly fictional data for an illustration. Never invent a service, testimonial, price, trading result, license, partnership or authorization.
2. For visual work read [identity](references/identity.md). For words read [voice](references/voice.md). Use [Persian and bilingual guidance](references/persian.md) when relevant. Preserve other brands' identities in partnership work.
3. Choose the closest route below. For a new campaign, landing page or cover, follow [studio practice](references/studio.md) and [art direction](references/art-direction.md). Compare with recent work when available. Sketch different silhouettes, including an alternative to the obvious split hero. Develop the hardest visual first and choose by what the audience can see and do at thumbnail and reading sizes. For routine adaptations, stay within the scope of any approved reference supplied.
4. Use the actual [assets](registry/assets.json), [tokens](assets/tokens.json) and [CSS](assets/bison.css). Start from a composition suited to this story. After sketching, use the [creative library guide](references/library.md) to select a relevant mechanism from the [studies](library/index.html). Borrow one decision and develop a distinct composition. The [palette gallery](catalogue/index.html) shows the logo and colors.
5. Inspect the actual output with the [review guide](references/review.md). For websites see [browser proof](references/proof.md). Fix the largest visible issue and check the new render against the first. Return the requested artifact, useful editable source, any material substitutions and checks actually run. Keep drafts local unless the user requests publication.

For approved references, use `node scripts/library.mjs all --approved` or check [study records](library/works.js) for status and scope. If none qualify, say so. Shortlists and notes never grant approval. Every study in 1.3.0 remains a concept for review.

## Pick a route

| Request | Open |
|---|---|
| Landing page, campaign site | [Web](references/web.md) and [art direction](references/art-direction.md) |
| Dashboard, mobile, forms, data | [Product](references/product.md) |
| PDF, white paper, report, deck, print | [Documents](references/documents.md) |
| Banner, thumbnail, social, performance ad | [Campaigns](references/campaigns.md) and [art direction](references/art-direction.md) |
| Photography, illustration, motion | [Media](references/media.md) |
| Email, notifications, support, copy | [Messages](references/messages.md) and [voice](references/voice.md) |
| Figma, component proposal, co-branding, delivery | [Handoff](references/handoff.md) |
| Review, refine, resize, translate | [Review](references/review.md) plus the target medium |

## Distinctive decisions

- Teach with one inspectable observation. Make the first action concrete. Speak with calm authority and respect uncertainty. No manufactured urgency or guaranteed outcomes.
- Use Deep Canopy #154734, Warm Terracotta #DC6B2F and Fresh Sprout #67C08B with a 70/20/10 hierarchy across the brand colors. White paper and open space matter. Choose high-contrast pairings, especially for small text.
- Keep the original right-facing animal, BISON and “Financial Solutions” as a single lockup. Give it 2B of clear space on each side, 1B only when constrained. No redrawing, recoloring, cropping, separation or mirroring.
- Use Space Grotesk flush left and licensed Peyda flush right. Scale paired Peyda to 92–95% of English. Preserve RTL shaping and the direction of data. Disclose draft substitutes. Use up to three weights and three sizes in one composition. Center only short display statements up to three lines.
- Prefer original, relevant evidence over borrowed landing-page sections. Apply external design methods only where they support Bison. A logo-free version should still feel specific to the idea and reader.

All paths are relative to this file. No installer or outside service is needed to read the kit. With Node, run `node scripts/context.mjs landing fa` here for a focused list of resources, or `node scripts/verify.mjs` to check package integrity. Without a shell, use the links and inspect the finished output directly.
