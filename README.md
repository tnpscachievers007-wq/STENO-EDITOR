# Strokes Editor (installable app)

Cut shorthand strokes from a page photo into word cards. Works offline once opened, installs like an app on phone, tablet and computer. Your work is saved on your own device.

## Put it on GitHub (free hosting with GitHub Pages)

1. Sign in at github.com, click **+** (top right) → **New repository**. Name it e.g. `strokes-editor`, set it **Public**, click **Create repository**.
2. On the new repository page click **uploading an existing file** (or **Add file → Upload files**).
3. Drag in **all** the files from this folder (`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `README.md`). Keep them all in the main folder, no sub-folders. Click **Commit changes**.
4. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait about a minute and refresh the Pages screen. Your app address appears there:
   `https://YOUR-USERNAME.github.io/strokes-editor/`

## Install it like an app

- **Android (Chrome):** open the address, tap the menu (⋮) → **Install app** (or **Add to Home screen**).
- **iPhone / iPad (Safari):** open the address, tap **Share** → **Add to Home Screen**.
- **Windows / Mac / Chromebook (Chrome or Edge):** open the address and click the install icon at the right of the address bar.

After the first visit it also opens with no internet.

## Using it

1. **+ Page image** (or drop a photo on the page area) to load a shorthand practice sheet.
2. **✨ Find strokes** finds every stroke on the page by itself (strokes above dotted lines), reads them left to right, line by line, and puts each one into a card. It takes a few seconds on a big page.
3. **＋ Words** to paste your words, one per line. Word 1 goes with stroke 1, word 2 with stroke 2, and so on. The two lists never have to match in number.
4. Fix anything: select a card and **drag on the page** to re-cut its stroke, double-click a card to jump to where it was cut, **⇄ Merge with next** joins two images side by side.
5. **⬇ Download zip** or **⬇ HTML to import** to get your strokes and words out.
6. **📄 Import HTML** brings in files made earlier by the Strokes Editor skill.

**Find strokes works best** on sheets where strokes sit above dotted ruling lines. On a printed book page, where strokes sit between printed words, it may box the words as well. Delete those cards and cut the strokes by hand with a drag.

## Good to know

- Your cards and page images are saved **in this browser on this device only** (not on GitHub). Use **Download zip** or **HTML to import** as your backup, and to move work to another device.
- Clearing the browser's site data, or **↺ Reset**, removes the saved work.
- To update the app later: upload the new `index.html` to the repository (Add file → Upload files, same name replaces it), and change `VERSION` in `sw.js` (for example `strokes-editor-v3`) so installed copies refresh.
