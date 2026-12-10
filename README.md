# EliteInsta — official website

Static site for EliteInsta v9.0. Light theme, gold accents, app-store style.

---

## Files

```
index.html          main page (SEO, JSON-LD, animations)
404.html            not found page
site.webmanifest    PWA manifest
robots.txt          crawl rules
sitemap.xml         sitemap
_headers            security + cache headers
favicon.ico         multi-size icon
favicon-32.png      favicon 32
favicon-48.png      favicon 48
icon-96.png         icon 96
icon-144.png        icon 144
icon-192.png        icon 192
icon-512.png        icon 512
apple-touch-icon.png  iOS icon
og-image.jpg        social share preview 1200x630
```

---

## Download link

```
https://github.com/elitevishal/EliteInsta/releases/latest/download/EliteInsta.apk
```

Used in 4 places: header, hero, bottom band, and the JSON-LD downloadUrl.

---

## Deploy to Cloudflare Pages

```
https://dash.cloudflare.com -> Workers & Pages -> Create -> Pages
   -> Connect to Git -> select the repo
   -> Framework preset: None
   -> Build command: (leave empty)
   -> Build output directory: /
   -> Save and Deploy
```

Then add the custom domain:

```
Project -> Custom domains -> Set up a domain
   -> elitesnap.eliteofficial.in   (or your chosen subdomain)
   -> Cloudflare will add the DNS record automatically
```

If DNS does not add itself, create it manually:

```
Type:   CNAME
Name:   eliteinsta
Target: <project-name>.pages.dev
Proxy:  Proxied (orange cloud)
```

---

## SEO checklist after deploy

```
1. Open https://eliteinsta.eliteofficial.in/ and confirm the page loads
2. Check /sitemap.xml and /robots.txt return 200
3. Google Search Console -> add the property
4. URL Inspection -> request indexing
5. Submit /sitemap.xml under Sitemaps
6. Test the share preview in Telegram by sending the link
```

---

## Notes

- Icons are generated from the new gold "V" logo you sent.
- The site is fully static — no server, no database, no build step.
- Animations respect prefers-reduced-motion.
- The download points straight at the GitHub release asset, so it starts
  immediately without an extra click.
