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

1. **+ Page image**, **📋 Paste** (or press **Ctrl+V** after copying a picture), or drop a photo on the page area, to load a shorthand page.
2. **＋ Words** and paste your words, one per line.
3. Select a card, then **drag on the page** to cut its stroke. With **next card after drag** on (in ⚙), the next card is selected after each cut, and an empty card is added automatically after the last one. Double-click a card to jump to where it was cut.
4. While you cut, the card you are cutting for is shown above the page (its number, word and image). **Ctrl+drag** on the page puts the 1st image into the card, and a second **Ctrl+drag** merges that image into the same card on the right. Press **N** or **Space** to move the page to the left edge, a little further down (Shift goes back up).
5. **⬇ Download zip** or **⬇ HTML to import** to get your strokes and words out.
6. **📄 Import HTML** brings in files made earlier by the Strokes Editor skill.

- The toolbars are kept short on purpose. **⚙** (above the page) opens the extra settings (card zoom, where boxes are placed, N key step, upscale, display options) and **? Tips** (top right) shows the list of tips. Both stay closed until you open them.

## Good to know

- Your cards and page images are saved **in this browser on this device only** (not on GitHub). Use **Download zip** or **HTML to import** as your backup, and to move work to another device.
- Clearing the browser's site data, or **↺ Reset**, removes the saved work.
- To update the app later: upload the new `index.html` to the repository (Add file → Upload files, same name replaces it), and change `VERSION` in `sw.js` (for example `strokes-editor-v10`) so installed copies refresh.
