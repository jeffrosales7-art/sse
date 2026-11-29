# Task: install the Amber Drive app code on the Wix site

You are operating my browser. I am already logged in to Wix. Make my site www.amberdrive.org installable as a phone app by adding one Custom Code snippet in Wix and publishing. Do not change anything else on the site.

## Step 1: check that the app files are online
1. Open https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@3c217a0af3fc24f1c9e63d88a6db81d94c30d12b/amberdrive-pwa/manifest.json
2. You should see JSON text with "name": "Amber Drive University Center". If you see an error or a "not found" page, STOP and report back to me.

## Step 2: open Custom Code in Wix
1. Go to https://manage.wix.com and open the site **Amber Drive** (www.amberdrive.org). If there is more than one site, pick the one whose domain is www.amberdrive.org.
2. In the site dashboard, open **Settings** (left sidebar), scroll to **Advanced**, and click **Custom Code**.
3. If Wix says Custom Code needs a Premium plan or connected domain, STOP and report back to me.
4. If a snippet named **"PWA"** already exists, STOP and report back to me. Do not add a duplicate.

## Step 3: add the snippet
1. Click **+ Add Custom Code** (top right).
2. Paste the code below, exactly as written, into the code box. If typing is required, type it exactly. Do not reformat or shorten it.
3. Set these options:
   - **Name:** PWA
   - **Add Code to Pages:** All pages, and **Load code once**
   - **Place Code in:** Head
4. Click **Apply**. If a confirmation dialog appears, confirm.

```html
<!-- Amber Drive PWA: paste into Wix > Settings > Custom Code > Head, All pages, Load code once -->
<link rel="manifest" href="https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@3c217a0af3fc24f1c9e63d88a6db81d94c30d12b/amberdrive-pwa/manifest.json" crossorigin="anonymous">
<meta name="theme-color" content="#ffffff">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Amber Drive">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" sizes="180x180" href="https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@3c217a0af3fc24f1c9e63d88a6db81d94c30d12b/amberdrive-pwa/icons/apple-touch-icon-180.png">
<script>
(function () {
  var KEY = 'ad-install-dismissed';
  var ua = navigator.userAgent;
  var isIOS = /iphone|ipad|ipod/i.test(ua);
  var isMobile = isIOS || /android/i.test(ua);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  function dismissed() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  if (!isMobile || standalone || dismissed()) return;

  var deferred = null;
  function show(text, onInstall) {
    if (document.getElementById('ad-install')) return;
    var bar = document.createElement('div');
    bar.id = 'ad-install';
    bar.setAttribute('role', 'dialog');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;display:flex;align-items:center;gap:12px;padding:12px 14px;background:#2d2d2d;color:#fff;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:14px/1.35 system-ui,-apple-system,sans-serif';
    bar.innerHTML = '<img src="https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@3c217a0af3fc24f1c9e63d88a6db81d94c30d12b/amberdrive-pwa/icons/icon-192.png" alt="" width="40" height="40" style="border-radius:9px;background:#fff;flex:none">' +
      '<div style="flex:1">' + text + '</div>' +
      (onInstall ? '<button id="ad-install-go" style="flex:none;background:#fbd107;color:#2d2d2d;border:0;border-radius:9px;padding:8px 14px;font-weight:600;font-size:14px">Install</button>' : '') +
      '<button id="ad-install-x" aria-label="Close" style="flex:none;background:none;border:0;color:#fff;font-size:22px;line-height:1;padding:4px">&times;</button>';
    document.body.appendChild(bar);
    document.getElementById('ad-install-x').onclick = function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      bar.remove();
    };
    if (onInstall) document.getElementById('ad-install-go').onclick = onInstall;
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    show('<b>Get the Amber Drive app</b><br>Add it to your home screen.', function () {
      deferred.prompt();
      deferred.userChoice.finally(function () { var b = document.getElementById('ad-install'); if (b) b.remove(); });
    });
  });

  if (isIOS && /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua)) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        show('<b>Get the Amber Drive app</b><br>Tap <b>Share</b> &#x2191; then <b>Add to Home Screen</b>.');
      }, 2500);
    });
  }
})();
</script>
```

## Step 4: publish
1. Open the site editor (click **Edit Site**) and click **Publish** in the top right. If Custom Code changes apply without publishing, publish anyway.
2. Close the editor without making any other changes.

## Step 5: verify
1. Open https://www.amberdrive.org in a new tab and reload it.
2. Open the page source (view-source:https://www.amberdrive.org) and search for `rel="manifest"`. Confirm that it is there and points to cdn.jsdelivr.net.
3. Report back:
   - whether every step succeeded
   - a screenshot of the Custom Code list showing the "PWA" snippet
   - anything Wix asked you that you were unsure about

## Rules
- Do not buy, upgrade or change any plan, domain or billing setting.
- Do not edit, delete or reorder any existing Custom Code snippet or page content.
- If anything looks different from these instructions and you are unsure, stop and ask me instead of guessing.
