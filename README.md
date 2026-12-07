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

1. **+ Page image** (the first button above the page), **📋 Paste** (or press **Ctrl+V** after copying a picture), or drop a photo on the page area, to load a shorthand page.
2. **＋ Words** and paste your words, one per line.
3. Select a card, then **drag on the page** to cut its stroke. With **next card after drag** on (in ⚙), the next card is selected after each cut, and an empty card is added automatically after the last one. Double-click a card to jump to where it was cut.
4. While you cut, the card you are cutting for is shown above the page (its number, word and image). **Ctrl+drag** on the page puts the 1st image into the card, and a second **Ctrl+drag** merges that image into the same card on the right. Press **N** or **Space** to move the page to the left edge, a little further down (Shift goes back up).
5. **⬇ Download zip** or **⬇ HTML to import** to get your strokes and words out.
6. **📄 Import HTML** brings in files made earlier by the Strokes Editor skill.

- The toolbars are kept short on purpose. **⚙** (above the page) opens the extra settings (card zoom, where boxes are placed, N key step, upscale, display options) and **? Tips** (top right) shows the list of tips. Both stay closed until you open them.

## Mobile mode (📱 Mobile button)

Tap **📱 Mobile** (top bar) for a full-screen landscape view of the page, made for a phone. If your phone does not turn by itself, turn it sideways.

- **Top row:** the current card (number, image and its word, which you can edit), then **Merge**, **Split**, **Join**, **◀ ▶** (previous / next card), **⇤↓** (next line), **↶** (undo), **Text** and **⋯**, and **✕ Exit**.
- **One finger** drags a box on the page to cut the image for the current card. **Two fingers** zoom (pinch) and move the page. **Double-tap** the page = the Space bar: the page goes to the left-most side, keeps its zoom, and moves a little further down (the next line). **Triple-tap** switches between *move mode* (one finger moves the page) and *cut mode* (one finger drags a box); the Pan button in **⋯** lights up in move mode. Undo is the **↶** button.
- **Where the box is shown:** when the page jumps to the current card, its **right edge sits on the exact middle line of the screen** and it is centred up and down. You can change this in **⋯ → ⚙ → Mobile: right edge X / Y**.
- **Merge:** if this card and the next card both have an image, they are joined at once (this one on the left). Otherwise Merge switches on, and the images you drag next are joined into this card, the 1st on the left and the 2nd on the right.
- **Split:** tap inside the word to put the cursor, then tap Split. The text after the cursor goes to the next card and the texts below move down one.
- **Join:** the next card's text comes into this card with one space, and the texts below move up one.
- **Text:** opens the text editor full screen and turns the phone to portrait by itself, with all its tools (rows, ▲▼, +, ×, search, A− A+, Words, Import and so on). **← Image** goes back to the page and to landscape. **Double-tap any card** (on the card, not in its word box) to go straight back to the page, at that card's box. (Where the phone cannot turn by itself, for example an iPhone, hold it the way the message says.)
- **⋯** opens every other tool of the editor (zoom, ⌖ Card, Bring card here, Pan, page picker, Paste, + Page image, the ⚙ settings including next card after drag, downloads, and so on).

## Good to know

- **↻ Refresh** (top bar) reloads the app and fetches the newest version when you are online. Your work is saved first.
- **⬇ Download zip** and **⬇ HTML to import** ask you for the file name first.

- Your cards and page images are saved **in this browser on this device only** (not on GitHub). Use **Download zip** or **HTML to import** as your backup, and to move work to another device.
- Clearing the browser's site data, or **↺ Reset**, removes the saved work.
- To update the app later: upload the new `index.html` to the repository (Add file → Upload files, same name replaces it), and change `VERSION` in `sw.js` (for example `strokes-editor-v13`) so installed copies refresh.
