# EliteInsta — official website (v9.0)

Static site + one Pages Function that streams the APK from this domain.

---

## Files

```
index.html            main page
404.html              not found page
site.webmanifest      PWA manifest
robots.txt            crawl rules
sitemap.xml           sitemap
_headers              security + cache headers
_routes.json          sends /download to the function
functions/download.js streaming APK proxy
favicon.ico           multi-size icon
favicon-32/48.png
icon-96/144/192/512.png
apple-touch-icon.png
og-image.jpg          1200x630 share preview
old-icon.png          previous gold V icon
README.md             this file
```

---

## Download path

The buttons point to `/download` on your own domain.

`functions/download.js` fetches the release asset and streams it back:

- the URL bar stays on eliteinsta.eliteofficial.in
- the body is streamed, never buffered, so 175 MB does not hit memory limits
- `Range` is passed through, so the download can pause and resume
- returns `Content-Disposition: attachment`, so the browser saves the file instead of opening it

Upstream source inside `functions/download.js`:

```
https://github.com/elitevishal/EliteInsta/releases/latest/download/EliteInsta.apk
```

Change that one line if the release URL ever changes.

---

## IMPORTANT — functions need wrangler or Git

Cloudflare Pages Functions are compiled at build time. A plain drag-and-drop
upload of the folder will NOT run them, and `/download` would return 404.

Use one of these two:

### Option A — wrangler (fastest)

```bash
npm i -g wrangler
wrangler login
cd public
wrangler pages deploy . --project-name=eliteinsta
```

That uploads the files AND compiles `functions/download.js`.

### Option B — connect the Git repo

Push these files to a repo, then in Cloudflare:

```
Pages -> Create -> Connect to Git -> pick the repo
   Framework preset: None
   Build command:    (leave empty)
   Build output:     /
```

---

## If you must use drag-and-drop

Then `/download` will not work. Change the three buttons back to the direct
GitHub release URL:

```
https://github.com/elitevishal/EliteInsta/releases/latest/download/EliteInsta.apk
```

The download still works, but the address bar shows github.com while it downloads.

---

## Deploy checklist

```
1. wrangler pages deploy . --project-name=eliteinsta
2. Open https://eliteinsta.pages.dev/download
   -> download should start, URL stays on your domain
3. Custom domains -> eliteinsta.eliteofficial.in
4. Search Console -> submit sitemap.xml
```

---

## Notes

- APK size shown on the page: 175 MB
- Icons are generated from the current Elite logo
- Animations respect prefers-reduced-motion
- Footer shows `build 2026-12-11c` so you can confirm which build is live
