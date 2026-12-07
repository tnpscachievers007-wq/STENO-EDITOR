# Strokes Editor

A single-page tool to cut shorthand strokes from a page photo and match each stroke with its word. It works in the browser, also on a phone, and can be installed like an app. It keeps working offline after the first visit.

## Files

- index.html : the whole app
- sw.js : service worker, saves the app for offline use
- manifest.webmanifest : lets you install the app on your phone or computer
- icon-192.png, icon-512.png, apple-touch-icon.png : app icons

## Put it on GitHub Pages

1. Make a new repository on GitHub.
2. Upload all the files from this folder to the main branch. Keep them at the top level, not inside another folder.
3. Open Settings, then Pages. Under Source choose Deploy from a branch, pick main and the root folder, and save.
4. Wait a minute. Your app is at https://YOUR-NAME.github.io/REPOSITORY-NAME/

## Install on a phone

Open the link in Chrome on Android, tap the menu, and choose Install app or Add to Home screen. On iPhone, open it in Safari, tap Share, and choose Add to Home Screen.

## Mobile view

Tap the Mobile button to get the full-screen landscape view. There is extra empty space around the photo, so a card can always reach the X and Y spot you set in the settings.

- Two fingers: zoom and move the page
- Double-tap: go to the next line
- Triple-tap: switch between moving the page and cutting boxes
- Next line (double-tap, N, Space or the next-line button): the left edge of the photo goes to the X line and the bottom line of the last box goes to the Y line. Set both in the settings under Mobile N.
- The word box in the top bar does not open the keyboard. Use the Text button to type words.

## Updating

When you upload a new index.html, open sw.js and change the VERSION name, for example from strokes-editor-v1 to strokes-editor-v2. This makes phones that saved the old copy fetch the new one.

## Your data

Your cards are saved in the browser on your own device. Clearing the browser data removes them, so use the app's save and export buttons to keep a copy.
