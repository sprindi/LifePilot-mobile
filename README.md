# LifePilot · Phone edition

The existing LifePilot planner adapted to a static, installable web app for GitHub Pages. No backend, account, API key, PC connection, analytics or personal-data upload is required.

Open the published link in Safari on iPhone, use **Share → Add to Home Screen → Add**, and open the new LifePilot icon. Begin using that installed copy; Safari and installed web apps can have separate browser storage.

Each browser stores its own tasks, ideas, routines, meal/training logs, reminders, notes, watch progress, saved videos, competition decisions and channel preferences. **Backup** in the planner opens export/import. Export regularly to Files. Clearing website data, uninstalling or browser storage cleanup may remove data. Backups can be transferred manually between devices; there is no automatic synchronization.

The planner works offline after its service worker completes the first online load. YouTube playback and external links need internet. Reminders require the app to be open; this edition does not provide background alarms or desktop widgets. Learning catalogs are published snapshots, labelled with their publication date. Video search searches the included library; additional YouTube links can be pasted and saved. It does not run the desktop RSS/research workers.

Only curated public learning metadata is bundled. Local PC tasks, notes, API connections, private media, personal competition decisions and history are excluded.

To preview, serve this directory with any static HTTP server. All assets and the manifest use relative paths, so the site works under a GitHub project URL. Browser data uses the `lifepilot-mobile:v1:` storage namespace.
