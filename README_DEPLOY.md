# Abuja Solar Map: how to put it online

This folder (`site/`) is the whole website. It is plain static files with relative paths, so it works at a
sub-path such as `https://YOUR-USER.github.io/YOUR-REPO/`. No server code and no database.

What is in it:

| File | What it is |
|---|---|
| `index.html` | The page |
| `data.json` | The 5,044 sites, council shapes, coverage cells and totals |
| `outlines.json` | Panel outlines. Only present after you add the outline file (section 6) |
| `config.js` | Settings. Ships with an empty Google key |
| `config.example.js` | The same settings with comments |
| `vendor/leaflet/` | The map library (Leaflet 1.9.4), so the site needs no outside script |
| `robots.txt`, `.nojekyll`, `favicon.*`, `apple-touch-icon.png` | Hosting files |

The page tells search engines not to index it (`robots.txt` and a `noindex` tag). Anyone with the link can
open it. It is not password-protected. The map shows solar on private homes, so share the link only with
people who need it.

Do not edit files in `site/` by hand, except `config.js`. The other files are rebuilt from `map/` by
`python3 map/build.py`. The build never overwrites `site/config.js`.

---

## 1. Make a restricted Google key (Google Cloud Console)

Do this once. You need a Google Cloud project with billing turned on.

1. Open <https://console.cloud.google.com/> and pick your project at the top of the page.
2. Go to **APIs & Services → Library**. Search for **Map Tiles API**. Click it, then click **Enable**.
3. Go to **APIs & Services → Credentials**. Click **Create credentials → API key**. Copy the key.
4. Click the new key's name to edit it:
   - **Name:** for example `Abuja solar map (website)`.
   - **Application restrictions:** choose **Websites**. Click **Add** and enter your site address with `/*`
     at the end. For GitHub Pages:
     `https://YOUR-USER.github.io/YOUR-REPO/*`
     (use your real user and repository names; for Firebase or Netlify see sections 4 and 5).
     To test on your own computer first, you can also add `http://localhost:8000/*`. Remove it afterwards.
   - **API restrictions:** choose **Restrict key** and tick **Map Tiles API** only. Nothing else.
   - Click **Save**. Changes can take up to 5 minutes to work.
5. Set a budget alert: **Billing → Budgets & alerts → Create budget**, for example US$5 a month with
   email alerts. This only warns you; it does not stop spending.

**Billing.** Google tile use is billed to this project. At the time of writing, the 2D Map Tiles SKU gives
the first **100,000 tiles a month free**, then about **US$0.60 per 1,000 tiles**. Check the current price
list on Google's Maps Platform pricing page. One person panning and zooming for a few minutes loads a few
hundred tiles, so normal internal use stays inside the free amount. Heavy use, or someone misusing the key
from your site, could cost money. The website restriction stops other sites from using the key.

**Why the key can be in a public file.** Browser map keys are always visible to the viewer. The two
restrictions above are what protect it. Never put a key there that is unrestricted or allows other APIs.

**Referrer note.** The page sends its full address to Google with each Google request, so a restriction to
`https://YOUR-USER.github.io/YOUR-REPO/*` works. If you later use a custom domain, add that domain too.

## 2. Put the key into `config.js`

`config.js` is in the top of the site folder. It looks like this:

```js
window.DSN_CONFIG = { googleKey: "" };
```

Put the key between the quotes and save:

```js
window.DSN_CONFIG = { googleKey: "PASTE-YOUR-RESTRICTED-KEY-HERE" };
```

With a key there, every viewer sees Google satellite by default, with no prompt, and the paste-a-key box is
hidden. With the key left empty, the map uses Esri imagery and shows a box where a viewer can paste their
own key (kept only in their browser).

Do not save the key anywhere else (not in `map/`, not in notes, not in chat).

## 3. Host it on GitHub Pages (recommended)

The site's files go at the **root of the repository** (not inside a sub-folder). GitHub Pages then serves
them at `https://YOUR-USER.github.io/YOUR-REPO/`.

**Important: who can see the repository.** On a free GitHub account, Pages only works from a **public**
repository. Anyone could then browse the files, including `data.json` with every site's coordinates, and
GitHub's own search can find them. If that is not acceptable, use a paid GitHub plan (Pro or Team), which
can publish Pages from a **private** repository; the website itself is then still open to anyone with the
link, but the repository is not. Firebase (section 4) avoids this question: only the website is public.

### First time

1. Sign in at <https://github.com/>. Click **+ → New repository**.
   Name it, for example `abuja-solar-map`. Choose Public or Private (see the note above). Do not add a
   README. Click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Open your `site` folder on your computer, select **everything inside it** (not the `site` folder itself),
   and drag it into the browser. This includes the `vendor` folder.
   Hidden files: `.nojekyll` starts with a dot, so your file browser may hide it. If it was not uploaded,
   click **Add file → Create new file**, name it `.nojekyll`, leave it empty and commit. (The site also
   works without it; it only makes GitHub publish faster.)
4. Click **Commit changes**.
5. Put the key in: click `config.js` in the repository, click the pencil (Edit), paste the key between the
   quotes as in section 2, and click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
7. Wait one or two minutes. The address appears at the top of the Pages settings:
   `https://YOUR-USER.github.io/YOUR-REPO/`. Open it.
8. Check: the map shows Google imagery, "Google Maps" at the bottom left, the imagery copyright line at the
   bottom right, and 5,044 sites with 33.57–39.49 MWp in the panel.

If you prefer the command line (Git installed):

```bash
cd site
git init -b main
git add -A
git commit -m "Abuja solar map"
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin main
```

Then do steps 5 to 8 above. The key ends up in the repository either way. That is acceptable only because
the key is restricted (section 1).

### Updating the site later

1. Rebuild on your computer: `python3 map/build.py`.
2. Upload the changed files (usually `index.html`, `data.json`, and `outlines.json` if you added outlines)
   with **Add file → Upload files**. Do **not** upload your local `config.js` over the one on GitHub if
   your local one is empty, or the key will be removed.
3. GitHub republishes within a minute or two. Reload the page (Ctrl+F5 / Cmd+Shift+R) if you see the old
   version.

Alternative layout: you can instead put the files in a `docs/` folder of an existing repository and choose
`/docs` in step 6. Everything else is the same.

## 4. Alternative: Firebase Hosting (your existing Google Cloud project)

Only the website becomes public; the files are not browsable as a repository.

1. Install Node.js (from nodejs.org), then in a terminal: `npm install -g firebase-tools`
2. `firebase login` (opens a browser to sign in with your Google account).
3. In the folder that **contains** `site/`: `firebase init hosting`
   - Choose **Use an existing project** and pick your Google Cloud project (add Firebase to it if asked).
   - Public directory: `site`
   - Configure as a single-page app: **No**
   - Set up automatic builds with GitHub: **No**
   - If asked to overwrite `site/index.html`: **No**
4. `firebase deploy --only hosting`
5. Your address is `https://PROJECT-ID.web.app` (also `https://PROJECT-ID.firebaseapp.com`).
6. Key restriction (section 1, step 4): add both `https://PROJECT-ID.web.app/*` and
   `https://PROJECT-ID.firebaseapp.com/*`. Put the key in `site/config.js` before deploying.
7. To update: rebuild, then `firebase deploy --only hosting` again.

## 5. Alternative: Netlify drag-and-drop

1. Put the key in `site/config.js` first (section 2).
2. Sign in at <https://app.netlify.com/> (a site dropped without signing in is deleted after a short time).
3. Go to <https://app.netlify.com/drop> and drag the whole `site` folder onto the page.
4. Netlify gives an address like `https://random-name-123.netlify.app`. You can rename it under
   **Site configuration → Change site name**.
5. Key restriction (section 1, step 4): `https://YOUR-SITE-NAME.netlify.app/*`.
   If you rename the site, update the restriction.
6. To update: open the site in Netlify, go to **Deploys**, and drag the rebuilt `site` folder onto the
   deploy area.

## 6. Adding the panel outlines

The outlines come from the Colab cell `colab/OUT1_outlines.py` (run it on a GPU; it writes
`solar_ng/results/site_outlines.geojson` in your Drive).

1. Download `site_outlines.geojson` from Drive and put it in the project's `data/` folder.
2. Run `python3 map/build.py`. It writes `site/outlines.json` and updates `site/index.html` and
   `site/data.json`.
3. Upload those three files to your host (section 3, 4 or 5).

Until then, the map works without outlines and the "Panel outlines" switch says they are not loaded yet.

## 7. Test on your own computer

```bash
cd site
python3 -m http.server 8000
```

Open <http://localhost:8000/>. Opening `index.html` directly as a file does not work (browsers block the
data file); the page says so. For Google imagery on localhost, the key needs `http://localhost:8000/*` in
its website list.

## 8. If something goes wrong

| What you see | Likely cause and fix |
|---|---|
| "The site's Google key did not work (… referer … blocked)" | The website restriction does not match the address. Check the exact address, `https`, and the `/*` at the end. |
| "… not authorized to use this API" | Map Tiles API is not enabled, or not ticked under API restrictions. |
| "… billing …" or grey Google tiles | Billing is not turned on for the Cloud project. |
| Esri imagery instead of Google, no message | `config.js` still has an empty key, or the old file is cached. Reload with Ctrl+F5. |
| Blank page with "Could not load the map data" | `data.json` was not uploaded, or the page was opened as a file. |
| Map shows but no map controls or markers | The `vendor` folder was not uploaded. |
