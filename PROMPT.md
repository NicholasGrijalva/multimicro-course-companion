# Reusable Prompt — Course Companion Slide Set

Drop this into Claude Code (or Cowork) to regenerate or extend the deck quickly.
Run it from inside the `course-companion/` folder.

---

## Original brief (verbatim)

> Review the client page and, using the same style as the multimicrosystems demo,
> make me a video slide set so I can share some course materials with the client.
> We're going to send this soon, so do as much as possible. We need a synopsis for
> each video showing the value of the videos so the client can use it to improve
> their business. Also research how to make a work order or Bill of Materials with
> Claude Cowork so we can compile a quick guide for them to implement.
> Compile it into a companion dir so I can use iTerm. Save my prompt in an md so I
> can use that with Claude Code quickly.

---

## Working prompt (paste this into Claude Code)

```
You are building a client-facing video course companion for Multimicro Systems,
in the Helmsmen house style.

CONTEXT
- Brand: Multimicro Systems (multimicrosystems.com) — electrical/lighting
  distribution & construction software (quotes, submittals, BOMs, orders, CRM).
- Visual style: match the existing Cahill demo. Tokens:
  navy #111B63, navy-deep #0c1247, orange #F04E23 (CTA), gold #f2a900,
  ink #363636, lavender bands #eef0f8. Fonts: Inter (body),
  IBM Plex Sans (headings), Titillium Web (display/numerals).
- Audience: Multimicro's non-technical team. Tone: business-first, plain English.

DELIVERABLE
- A SIMPLE single vertical-scroll page (index.html + deck.css). No JS, no
  build step. Stacked Cahill-style sections, scrolling top to bottom.
- A video curriculum: one <section class="vid"> per course video. Each is a
  16:9 video frame (paste a YouTube /embed/, Vimeo, or local mp4) next to a
  SMALL description card (kicker + h2 + 1–2 sentence "why it matters" + duration).
  Alternate `tint` and `flip` classes for the striped zig-zag look.
- Curriculum = curated Anthropic Academy courses (anthropic.skilljar.com):
  Claude 101, AI Fluency Framework, AI Fluency for Small Businesses,
  Intro to Cowork (★ core), Claude Code 101, Agent Skills, Subagents,
  MCP, AI Capabilities & Limitations.
- A Work Order / BOM quick-guide slide + a full guides/work-order-bom-quickguide.md.
- A closing "next steps" slide.

RULES
- Synopses must tie each video to real Multimicro workflows (BOMs, submittals,
  quotes, orders) — never generic AI hype.
- Keep all editable content in the DECK array at the top of deck.js; keep the
  render engine separate and untouched by content edits.
- Bundle brand assets in assets/. Favicon + logo from the demo.

TASKS I MIGHT ASK NEXT
- "Add a video: <title> / <url> / <why-it-matters>" → append to DECK.
- "Swap the curriculum to <my own videos>" → replace embed URLs + synopses.
- "Export to PDF/PPTX" → render slides to a deck file.
- "Tighten a synopsis" → edit the `value` field for that slide only.
```

---

## Serve it from iTerm

```bash
cd "course-companion"
python3 -m http.server 8080
# then open http://localhost:8080
```
