# Task: apply the mobile design patch to amberdrive.org (Wix)

You are operating my browser. I am already logged in to Wix. Each page of www.amberdrive.org is one big "Embed HTML" (custom code) block. For each of the 10 pages below you will:
(A) add ONE line of code to that page's embed, and
(B) set the embed's height in the MOBILE editor to the number in the table.

Do not change anything else. The patch only affects phones; the desktop site must look exactly the same as before.

## The line to add (identical for every page)

```html
<script src="https://cdn.jsdelivr.net/gh/jeffrosales7-art/sse@c8a0f09428ff3bacb626bf459597d430db98ecc0/amberdrive-pwa/mobile-polish.js"></script>
```

## Pages and new mobile heights

| # | Page (menu name) | URL path | New MOBILE embed height (px) |
|---|---|---|---|
| 1 | HOME | / | 10520 |
| 2 | ABOUT | /about | 11360 |
| 3 | SAFE SPACE | /safe-space | 20610 |
| 4 | FORMATION PROGRAMS | /leadership-academic-development | 12830 |
| 5 | TORCH AWARD | /torch-award | 7670 |
| 6 | DONATION | /donation | 4360 |
| 7 | RESIDENCE HALL | /residence-hall | 11840 |
| 8 | VISIT AMBER | /visit-amber | 5380 |
| 9 | ALUMNI | /amber-alumni | 7650 |
| 10 | CONTACT US | /contact-us | 5720 |

## Steps

1. Go to https://manage.wix.com, open the site whose domain is www.amberdrive.org, and click **Edit Site** to open the Wix Editor.
2. For each page in the table, in order:
   1. Switch to that page using the Pages menu at the top of the editor.
   2. **Desktop view** (default): click the large embedded block that holds the page content. Click **Edit Code** (or Settings → Enter Code).
   3. In the code box, find the text `</body>` near the very end (use Ctrl/Cmd+F inside the box if available). Put the cursor immediately **before** `</body>` and paste the line above. If the code has no `</body>`, paste the line at the very end of the code instead.
      - If the line is already there (search for `mobile-polish.js`), do not add it again.
      - Do not change, reformat or delete any other code.
   4. Click **Update** / **Apply** to save the code.
   5. Switch to **Mobile view** (the phone icon at the top of the editor).
   6. Click the same embedded block. Open its size settings: click the block, then the **Layout / Size** control, or use the W/H fields in the toolbar or inspector panel. Set **H (height)** to the number in the table for this page. Do not change the width or position.
      - If the height cannot be typed, drag the bottom handle until the height readout shows the number (within ±10 px is fine).
   7. Switch back to Desktop view before moving to the next page. Do not change the desktop height.
3. After all 10 pages are done, click **Publish** (top right).

## Verify

1. Open each URL from the table on www.amberdrive.org in a new tab. In Chrome DevTools, turn on device emulation (iPhone 12/13/14), reload, and check:
   - The swipe-card rows ("Swipe to see more") start with the first card 24 px in from the left edge, not touching the screen edge.
   - On HOME and RESIDENCE HALL, the four stats (e.g. 1996 / 300 / 1:1 / 2 min) show as a 2×2 grid.
   - The main buttons at the top of each page span the full width.
   - The bottom of each page ends cleanly before the black footer: nothing is cut off, and there is no large blank gap.
2. Turn device emulation off and confirm the desktop site looks unchanged.
3. Report back: a list of the 10 pages with ✅ or ❌ for (A) code added and (B) height set, plus phone-size screenshots of HOME and DONATION.

## Rules

- Do not buy, upgrade or change any plan, domain, app or billing setting.
- Do not edit text, images, menus, the header or the footer.
- If an embed's code looks very different from a full HTML page (for example it is empty, or it is a website address rather than code), skip that page and report it.
- If content is cut off at the bottom of a page after you set the height, increase that page's mobile height by 100 px and check again.
- If anything does not match these instructions and you are unsure, stop and ask me instead of guessing.
