# Lawniche

Website for Lawniche, Guwahati: insolvency and bankruptcy, legal and secretarial, auditing and taxation.

Built with Next.js. Live at https://lawniche.vercel.app

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3111

## Notes

- Content lives in `data/` (services, long-form copy, site settings, SEO helpers).
- Contact details in `data/services.js` are placeholders; set `contactReady: true` in `data/site.js` once they are real.
- The enquiry form does not send anywhere yet.
- The ranking plan is kept outside this repository.
- Add `?intro` to any address to replay the first-visit animation.
