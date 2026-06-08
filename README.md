# Course Companion — Claude & Cowork for Multimicro Systems

A self-contained, branded video slide deck + hands-on quick guides, built by
Helmsmen to get the Multimicro Systems team productive with Claude and Cowork.
No build step, no dependencies — just open it in a browser or serve the folder.

---

## Run it from iTerm

```bash
cd "course-companion"
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.

Or use the bundled one-liner:

```bash
./serve.command        # double-clickable on macOS, or run from iTerm
```

> You can also just double-click `index.html` to open it directly. Serving via
> `http.server` is only needed if you embed **local** `.mp4` files (browsers block
> local file playback when opened with `file://`). YouTube/Vimeo embeds work either way.

---

## Add your own video links

It's one plain vertical-scroll page — everything lives in **`index.html`**. Each
video is one `<section class="vid">`. To drop a video in, replace the
`<a class="placeholder">…</a>` block inside `.frame` with:

```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID" title="..."
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen></iframe>
```

| Source | Use this URL form |
|---|---|
| YouTube | `https://www.youtube.com/embed/VIDEO_ID`  *(the `/embed/` form, not `/watch?v=`)* |
| Vimeo | `https://player.vimeo.com/video/VIDEO_ID` |
| Local file | `<video controls src="videos/clip.mp4"></video>` *(drop the file in a `videos/` folder here)* |

Leave the placeholder in place and the section keeps its branded card (which links
out to the source course). Edit the `<h2>` and `<p>` in each `.card` to taste, and
duplicate a whole `<section class="vid">` to add more. Alternate the `tint` and
`flip` classes for the striped, zig-zag look.

> **This is built for Cowork to fill in:** point Cowork at this folder and say
> *"open index.html and put each video's embed link into the matching section."*

---

## What's inside

```
course-companion/
├── index.html        ← open this / serve this — ALL content lives here
├── deck.css          ← brand styling (navy / orange / gold)
├── assets/           ← Multimicro logo + favicon + imagery
├── guides/
│   └── work-order-bom-quickguide.md   ← BOM / Work Order workflow for Cowork
├── PROMPT.md         ← reusable prompt to regenerate/extend with Claude Code
├── serve.command     ← double-click to serve locally
└── README.md         ← this file
```

## The page at a glance

Just scroll down. Top to bottom: hero → **nine video sections** (Claude 101 ·
AI Fluency · AI Fluency for Small Business · **Intro to Cowork ★** · Claude Code 101
· Agent Skills · Subagents · MCP · Capabilities & Limitations), each a video frame
plus a short description card → the Work Order / BOM quick guide (full version in
`guides/`) → footer.

---

*Built by Helmsmen for Multimicro Systems. Course videos © Anthropic
(Anthropic Academy — anthropic.skilljar.com).*
