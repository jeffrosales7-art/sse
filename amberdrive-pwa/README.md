# Amber Drive PWA

Makes www.amberdrive.org (a Wix site) installable on phones as an app.

Wix cannot serve files from the site root, so the manifest and icons live here and are
served through jsDelivr, pinned to commit `3c217a0`:

https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@3c217a0af3fc24f1c9e63d88a6db81d94c30d12b/amberdrive-pwa/manifest.json

## Install on Wix

1. Wix Dashboard > **Settings** > **Custom Code** (under Advanced) > **+ Add Custom Code**.
2. Paste the full contents of `wix-head-snippet.html`.
3. Name it "PWA", choose **All pages**, **Load code once**, place in **Head**. Apply.
4. Publish the site.

## What users get

- **Android (Chrome):** an "Install" banner, or Menu > Install app. Opens full-screen with the torch icon.
- **iPhone (Safari):** a hint to tap Share > Add to Home Screen. Opens full-screen.
- Mobile only. Hidden once installed or after the user closes it.

## Limits

No offline mode or push notifications: those need a service worker served from
amberdrive.org itself, which Wix doesn't allow.

## Changing icons or colors

Edit the files here, commit, and replace the commit hash in `wix-head-snippet.html`
(and in Wix) with the new commit hash so jsDelivr serves the new version.
