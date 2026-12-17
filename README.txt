OVERWORLD — standalone world-building tool
==========================================

WHAT'S IN THIS FOLDER
  index.html      The whole app. This is the only file you need on a computer.
  manifest.json          \
  sw.js                   |
  icon.svg                |  Only needed to install OverWorld as an app
  icon-192.png             > (iPad, phone, or desktop). Upload all of these
  icon-512.png            |  to GitHub alongside index.html.
  icon-maskable-512.png   |
  apple-touch-icon.png   /

ON A COMPUTER (Windows, Mac, Linux)
  Double-click index.html. It opens in your browser and works offline.
  Your work autosaves inside that browser as you type.
  Fonts from Google load when you're online; offline, it falls back to
  built-in fonts. Fonts you import yourself always work offline.

SAVING AND SYNCING WITH GOOGLE DRIVE
  Your project file (something.overworld.json) holds every world, image and
  imported font. Keep it in Google Drive to move between devices.

  Save (Ctrl+S / Cmd+S):
    - Chrome or Edge: pick a folder inside Google Drive (with Google Drive for
      desktop installed). Later saves write straight back to the same file.
    - Other browsers: the file downloads; move it into Google Drive.
    - iPad: the share sheet opens. Choose "Save to Files", then Google Drive.

  Open (Ctrl+O, or "Open file" in the sidebar, or drag the file onto the page):
    - Merge: keeps the newest version of every item. Use this to bring in
      changes from another device.
    - Replace: uses exactly what's in the file.

  The red dot on Save means you have changes that aren't in your file yet.
  Tip: save before switching devices, and Merge when you arrive.

ON AN IPAD
  Safari can't run a web app straight from the Files app or Google Drive, so
  OverWorld needs to be served from a web address once. The free, simple way:

  1. Create a free GitHub account if you don't have one.
  2. Make a new public repository (for example "overworld").
  3. Upload all five files from this folder (Add file > Upload files).
  4. In the repository: Settings > Pages > Source: "Deploy from a branch",
     Branch: main, folder: / (root). Save. After a minute you get an address
     like https://yourname.github.io/overworld/
  5. On the iPad, open that address in Safari, tap Share, then
     "Add to Home Screen".

  From then on it opens like an app and works offline. Your worlds live on
  the iPad; use Save / Open file with Google Drive to move them between
  devices. The same address also works on any computer or phone, and Chrome
  or Edge on a computer can install it as an app (install icon in the
  address bar).

  Updating later: upload the new index.html to the repository, and change
  the VERSION line at the top of sw.js (for example overworld-v3) so devices
  pick up the new copy.

IMPORTING FROM OTHER FILES
  Press "Import files" (sidebar, home screen or Create), or drag files onto
  the page. You can pick several at once:
    - JSON from any app (characters, places, species, items, events…)
    - Word documents (.docx) — headings become entries; "Age: 30" style
      lines become fields; a heading like "Characters" sets the type
    - Plain text and Markdown (.txt, .md)
    - Fortelling backups and .zip archives — any JSON, text or Word files
      inside are read
  You'll see a preview of every group found and can choose what each one
  becomes before anything is added.

KEEP A BACKUP
  Browsers can clear website storage (Safari may do this to sites you haven't
  opened in a while). Your project file in Google Drive is your real backup —
  save to it regularly.
