# Identity and production | Volume 01, pp. 34–58

## Artwork | pp. 34–39, 43

Pages 34–36 introduce construction and the primary vertical lockup. Use the artwork as one unit. The 24 vector paths in each SVG are extracted from page 36. Transparent 1200 px PNGs are included for raster-only tools. The paths contain the original typography. The PDF's logo outlines are independent of the fonts used for live text.

| Artwork in assets/logos | Background shown | Page |
|---|---|---|
| bison-canopy.svg | White, terracotta, #A3E635 or #F1F5F9 | 36–37, 43 |
| bison-white.svg | Deep Canopy or terracotta | 1, 37 |
| bison-terracotta.svg | Deep Canopy | 37 |
| bison-black.svg | White, near-black sampled from PDF fill #221F1F | 37 |
| bison-pale.svg | #0F1419, using the printed #F1F5F9 label for the light artwork | 43 |

Each has a matching .png. Prefer white on canopy or canopy on white when the descriptor is small. Check the final medium for legibility. The book specifies no minimum pixel width. Increase the entire lockup if the descriptor gets too small.

**Clear space, p. 38.** B is the capital B in the wordmark. The diagram uses one B width horizontally and one B height vertically. Leave two units on every side and at least one unit in severely restricted formats. Relative to the visible artwork width W, a conservative implementation reserves 0.45W left/right and 0.49W above/below, or 0.225W and 0.245W in tight spaces. The example CSS uses 0.50W all around, or 0.25W when constrained. The files are tightly bounded. Count unobstructed background space once. The half-B and quarter-B interior gaps are built in.

**Misuse, p. 39.** Retain the right-facing animal, BISON and “Financial Solutions” together. No isolated animal, descriptor-free logo, retyping, rearranging, rotating, reflection, skew, stretching, redrawing, cropping, selective coloring, unauthorized color, gradient, shadow, stroke or low contrast. Construction lines on p. 35 and the cropped backdrops on pp. 8 and 11 are examples inside the book. They do not authorize dismantling the lockup or using a standalone icon. Use a simple color field or chart detail for decoration.

## Color | pp. 40–43

| Name and alias | Digital value | sRGB | Book CMYK | Book Pantone | Share |
|---|---|---|---|---|---|
| Deep Canopy / Deep Forest Green | #154734 | 21, 71, 52 | 86, 45, 78, 49 | 3435 C | 70% |
| Warm Terracotta / Ochre Orange | #DC6B2F | 220, 107, 47 | 10, 70, 95, 0 | 7578 C | 20% |
| Fresh Sprout / Neon Mint | #67C08B | 103, 192, 139 | 60, 0, 60, 0 | 3385 C | 10% |

Use the p. 41 composition as a hierarchy among the three colors. The book also uses white editorial pages, strong single-color chapter dividers and generous open space. Green leads, orange directs attention and mint highlights a detail. Page 42 ramps and p. 43 secondary colors are in [tokens.json](../assets/tokens.json). Use secondary #A3E635 sparingly, #0F1419 for ink and #F1F5F9 for a pale surface.

**Recorded decisions for ambiguous swatches**

- The p. 40 mint RGB line reads 61, 219, 61. The HEX and the actual vector fill agree on #67C08B (103, 192, 139). Use HEX for digital work.
- All p. 42 centers carry the green label and some green rectangles repeat the same fill. Use the three p. 40 anchors at the centers and p. 42 text labels for the other shades. The secondary HEX labels on p. 43 take priority over slightly different PDF paint values.
- The print numbers above are transcribed references. Proof the intended stock, profile and spot colors with the printer, particularly mint. Do not derive production separations from a screenshot or assume perfect equivalence.

**Contrast checks for digital use.** The ratios below are calculated for the printed HEX values. Aim for at least 4.5 to 1 for ordinary text. Keep orange on green and white on orange to large, bold display work or graphical accents. For a small action label on terracotta use ink. Avoid mint on white for essential marks. Add labels or shape differences to data.

| Pair | Ratio |
|---|---|
| White / canopy | 10.59 |
| Pale / canopy | 9.67 |
| Mint / canopy | 4.79 |
| Ink / terracotta | 5.45 |
| Canopy / terracotta | 3.12 |
| White / terracotta | 3.39 |
| White / mint | 2.21 |

## Type | pp. 44–52

The named rules take precedence over incidental PDF fonts. The two faces share a clean geometric structure and clear counters for dense analytical work. Use tabular numerals for columns and dynamic metrics.

| Role | English, Space Grotesk, pp. 45–48 | Persian, Peyda, pp. 49–52 |
|---|---|---|
| Display, key statement and large figures | Bold 700, tracking −0.02 to −0.03 em | Bold or ExtraBold, normal spacing |
| Section, UI, navigation, chart label | Medium 500 | Medium or SemiBold |
| Paragraph, report, contract, lesson | Regular 400 | Regular |
| Optional metadata, technical footnote, coordinates | Light 300, sparingly | Light, sparingly at a readable size |

The fourth role is an option within a three-weight limit. For example, reuse regular for captions when medium and bold are already in use. The sample on p. 48 includes technical coordinates as an example of scale. Only use details with real meaning for the task.

- [English files](../assets/fonts/) include the original SpaceGrotesk.ttf from [Google Fonts](https://github.com/google/fonts/tree/main/ofl/spacegrotesk), a variable WOFF2 for the web and static Light, Regular, Medium and Bold TTF instances for documents. The CSS references the WOFF2 and three static print faces. Preserve these relative paths or adapt the declarations to the project. Keep the [OFL](../assets/fonts/OFL.txt) with distributed font files.
- **Persian.** Use the licensed Peyda files for the target channel if available. Register the family as Peyda, using real weights. No full Peyda files were included in the source. Do not turn embedded subsets into a standalone font. The CSS allows system fallbacks for drafts. Check the rendered face and disclose the fallback. Use a shaping-capable layout engine, keep logical text order, set lang="fa" dir="rtl", isolate Latin symbols and codes with bdi, and check punctuation, digits, currency, joining and copy/paste. A full Peyda family is needed for exact output.

## Grid and restrictions | pp. 53–58

Use a consistent alignment grid and open margins. English runs flush left with a ragged right edge. Persian runs flush right with a ragged left edge. Align bilingual columns optically and scale Peyda to 92–95% of its English counterpart when juxtaposed. The CSS uses 94%. Keep connected script at normal tracking. Pair equivalent hierarchy levels across scripts. Centering is reserved for a short cover, statement or monumental headline up to three lines. Body text and lists keep their natural edge.

Never force justification in narrow columns or on the web. No type distortion, artificial weights, drop shadows, outer glows, heavy strokes or gradients on text. Avoid loose tracking on lowercase English, crowded leading and clutter. Use up to three sizes and three weights in each layout, with corresponding optical adjustments for Persian. Page 58 is the closing page.

## Applying the book across formats

These are practical extensions. The book does not mandate a UI kit, a photographic style, animations, breakpoints or fixed page dimensions.

- **Landing pages and platform UI.** Start with one specific task, a clear headline, direct action and relevant product evidence. A plain green field, bold left anchor and a single precise chart often suffice. Use the visible square-and-rule motif from pp. 1–4 as a small detail. Preserve focus visibility, keyboard access, adequate contrast and unclipped layouts on narrow screens. Keep functional state colors understandable without hue. The example uses real data calculations on a synthetic series.
- **PDFs, reports and slides.** The book itself is 16:9. Adapt the grid to requested stock or screen. Use a quiet cover, green or white reading surfaces, short contrasting section breaks, aligned numerical tables and unobtrusive folios. Put sources and risk information where readers can see them. Embed or subset the actual fonts. Keep charts and logos vector when supported. Render all pages to check shaping and cropping.
- **Social, email and campaigns.** Use one message per frame, a complete lockup and a short, specific action. Keep critical text live where supported. For email, test image blocking and fallback metrics. For motion, hold a clear end frame and protect logo proportions throughout. If imagery is useful, choose it to explain the subject and avoid luxury or profit clichés. Add lettering and logos in the layout tool.
