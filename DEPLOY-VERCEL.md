# Deploy to Vercel

This is a plain static site (HTML/CSS/JS, no build step), so Vercel hosting is quick.
Pick whichever method you like — both give you a public `https://…vercel.app` URL you
can send to the client.

---

## Option A — Vercel CLI (fastest, from iTerm)

```bash
# one-time: install the CLI and sign in
npm i -g vercel
vercel login

# from inside this folder
cd "course-companion"
vercel            # creates a preview deployment, asks a few questions
vercel --prod     # promotes it to your production URL
```

When it asks **"In which directory is your code located?"** just press Enter (`./`).
There's no framework and no build command — accept the defaults. The included
`vercel.json` already sets clean URLs and asset caching.

---

## Option B — Drag & drop (no terminal)

1. Go to **https://vercel.com/new** and sign in.
2. Choose **"Deploy"** → look for the drag-and-drop / "deploy a folder" option,
   or use the Vercel desktop app.
3. Drag this whole **`course-companion`** folder in. Vercel detects it as a static
   site and publishes it.

> Tip: zip the folder first if the uploader wants a single file —
> `cd .. && zip -r course-companion.zip course-companion` — then upload the zip.

---

## Option C — Connect a Git repo (best for ongoing edits)

1. Push this folder to a GitHub/GitLab repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. Build command: **(leave empty)**.
   Output directory: **(leave empty / root)**. Deploy.

Every push to the repo then auto-deploys, and you get preview URLs for branches.

---

## After it's live

- The YouTube videos will play normally — they only failed locally because a
  `file://` page can't host embeds. On a real `https://` Vercel URL they work fine.
- Want a custom domain (e.g. `learn.helmsmen.io`)? In the Vercel project go to
  **Settings → Domains** and add it, then point the DNS record Vercel shows you.

*Static deploy — nothing here runs server-side, so there are no secrets or env vars to set.*
