// Data for the offline library and the Node selector. Keep values as plain JSON.
globalThis.BISON_WORKS = [
  {
    "id": "photo",
    "title": "Reading stone",
    "medium": "Photography",
    "group": "Editorial",
    "format": "Three crops",
    "status": "concept",
    "open": "photo.html",
    "preview": "previews/photo.webp",
    "sources": [
      "stone.jpg",
      "photo.html",
      "photography.md"
    ],
    "routes": [
      "photo",
      "document",
      "deck",
      "landing",
      "banner",
      "thumbnail"
    ],
    "summary": "A lens enlarges a pencil mark on a printed grid.",
    "why": "A tactile object can introduce a lesson on scale. The orange bend stays recognizable in three aspect ratios.",
    "limit": "The image was generated with AI. Never use it as proof of an event, customer, product or numeric relationship.",
    "brief": "Direct a still life around a single optical effect. Check the focal detail in both wide and portrait crops. Place copy and the complete logo separately."
  },
  {
    "id": "bell",
    "title": "The Closing Bell",
    "medium": "Campaign",
    "group": "Campaigns",
    "format": "Interactive invitation",
    "status": "concept",
    "open": "bell.html",
    "preview": "previews/bell.webp",
    "sources": [
      "bell.html",
      "bell.svg"
    ],
    "routes": [
      "landing",
      "banner",
      "paid",
      "social",
      "thumbnail"
    ],
    "summary": "A fictional workshop takes its name from the shape of a price trace.",
    "why": "The trace rises into a bell and returns to its starting point. Opening the agenda reveals how participants would dissect the day.",
    "limit": "The date, workshop and prices are invented. Replace the whole event brief with verified details for production.",
    "brief": "Unite the event name and the central lesson in one graphic. Make the agenda reachable by keyboard and show how long each activity takes."
  },
  {
    "id": "climb",
    "title": "The climb back",
    "medium": "Web lesson",
    "group": "Interactive",
    "format": "Interactive landscape",
    "status": "concept",
    "open": "../catalogue/climb.html",
    "preview": "previews/climb.webp",
    "sources": [
      "../catalogue/climb.html",
      "../catalogue/ridge.js"
    ],
    "routes": [
      "landing",
      "product",
      "motion",
      "audit"
    ],
    "summary": "A moving trail marker connects the size of a fall to the rise needed to recover.",
    "why": "Changing the fall moves the marker and recalculates the denominator. The visitor can test a guess before reading the explanation.",
    "limit": "The landscape illustrates a concept. The formula carries the precise relationship. Do not reuse this as a default campaign scene.",
    "brief": "Build a working explanation of a counterintuitive relationship. Use one input and an original visual response. Expose the arithmetic separately."
  },
  {
    "id": "tape",
    "title": "Paper break",
    "medium": "Illustration",
    "group": "Editorial",
    "format": "Vector artwork",
    "status": "concept",
    "open": "tape.svg",
    "preview": "previews/tape.webp",
    "sources": [
      "tape.svg"
    ],
    "routes": [
      "photo",
      "banner",
      "thumbnail",
      "document",
      "landing"
    ],
    "summary": "A break in a paper roll interrupts a printed trace.",
    "why": "Use a physical interruption to explain missing observations. The torn edges carry the idea even at thumbnail size.",
    "limit": "Keep the tear visible at the intended crop. The line is an illustration. Use a measured chart to communicate prices.",
    "brief": "Design an editorial illustration about a gap in a record. Choose a physical object that makes the gap visible, with a distinct silhouette at small scale."
  },
  {
    "id": "social",
    "title": "Five pieces",
    "medium": "Social",
    "group": "Campaigns",
    "format": "3 frames in 2 formats",
    "status": "concept",
    "open": "social.html",
    "preview": "previews/social.webp",
    "sources": [
      "social.html"
    ],
    "routes": [
      "social",
      "paid",
      "banner",
      "thumbnail"
    ],
    "summary": "Twenty-five tiles become twenty, then twenty-five again.",
    "why": "The five removed pieces stay countable. The new base explains why removing 20% and adding 25% returns the original count.",
    "limit": "Recompose for each placement. Check captions and the logo against real interface overlays before posting.",
    "brief": "Tell one numerical story over three frames. Start with a question, keep the objects countable and make the denominator explicit. Create a feed and a story version."
  },
  {
    "id": "motion",
    "title": "Between two marks",
    "medium": "Motion",
    "group": "Campaigns",
    "format": "8 seconds",
    "status": "concept",
    "open": "motion.html",
    "preview": "previews/motion.webp",
    "sources": [
      "motion.html"
    ],
    "routes": [
      "motion",
      "social",
      "landing"
    ],
    "summary": "The opening and closing prices match. The path between them changes.",
    "why": "An initial hold, a single reveal and a readable last frame explain what endpoints omit. Scrub the example or leave it still.",
    "limit": "The pace is illustrative. Do not interpret playback speed as market time. Preserve a reduced-motion equivalent.",
    "brief": "Animate one change over eight seconds with a legible hold at the end. Provide play, pause, replay, scrubbing and a complete still frame."
  },
  {
    "id": "report",
    "title": "Reading a range",
    "medium": "Report",
    "group": "Documents",
    "format": "A4 · 2 pages",
    "status": "concept",
    "open": "layouts.html#page",
    "preview": "previews/report.webp",
    "sources": [
      "layouts.html",
      "stone.jpg"
    ],
    "routes": [
      "document",
      "pdf",
      "handoff"
    ],
    "summary": "A photographic cover leads to an aligned numerical comparison.",
    "why": "A shaded column directs attention to the changing low. The evidence page contains the full calculation for readers away from a screen.",
    "limit": "The photo and prices are illustrative. Replace both for a real report and recheck the table after printing.",
    "brief": "Develop a two-page report that keeps one visual question on the cover and answers it with a complete comparison. Verify the print export."
  },
  {
    "id": "slides",
    "title": "Range layouts",
    "medium": "Presentation",
    "group": "Documents",
    "format": "16:9 · 2 layouts",
    "status": "concept",
    "open": "layouts.html#wide",
    "preview": "previews/slides.webp",
    "sources": [
      "layouts.html",
      "stone.jpg"
    ],
    "routes": [
      "deck",
      "handoff"
    ],
    "summary": "A projected title layout and a corresponding evidence layout.",
    "why": "The presentation preserves the cover subject and reduces the explanation to a single finding. The table remains live text at room scale.",
    "limit": "These are editable HTML layout references. Rebuild with native elements for an editable slide deck. Avoid using screenshots as text.",
    "brief": "Compose a projected opening and an evidence layout. Preserve the brand lockup and a consistent baseline. Make the key comparison clear from the back of a room."
  },
  {
    "id": "inspector",
    "title": "Session inspector",
    "medium": "Product UI",
    "group": "Interactive",
    "format": "5 preview states",
    "status": "concept",
    "open": "inspector.html",
    "preview": "previews/inspector.webp",
    "sources": [
      "inspector.html"
    ],
    "routes": [
      "product",
      "figma",
      "handoff",
      "audit"
    ],
    "summary": "One fictional dataset, two sort orders and five interface states.",
    "why": "The common scale makes the lengths comparable. A missing low stays unknown. Retrying restores the selected order.",
    "limit": "This is a proposed component. No approved platform screen or live connection is represented. Confirm the real product before reuse.",
    "brief": "Prototype a single comparison task with empty, loading, incomplete and recovery states. Preserve user input and distinguish missing data from zero."
  },
  {
    "id": "ranges",
    "title": "Read the range",
    "medium": "Chart",
    "group": "Interactive",
    "format": "Web and print",
    "status": "concept",
    "open": "../assets/example.html",
    "preview": "previews/ranges.webp",
    "sources": [
      "../assets/example.html"
    ],
    "routes": [
      "landing",
      "product",
      "pdf",
      "document",
      "audit"
    ],
    "summary": "Different time windows share one high and expose three lows.",
    "why": "The fixed high lets a reader isolate the effect of changing the period. The print view replaces interaction with all three calculations.",
    "limit": "Values are fictional. Preserve units, repeated high and calculation labels. Use a separate design for unrelated questions.",
    "brief": "Show what changes as the visitor varies a period. Keep the reference value fixed and provide all comparison states in print."
  }
];
