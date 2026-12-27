# Patrick (PJ) Greenan II — IT Portfolio

Personal portfolio website for **Patrick (PJ) Greenan II**, an Information Technology professional (A.A.S. IT, Cybersecurity specialization) based in Buffalo, NY.

Live site: [patrickgreenan.com](https://patrickgreenan.com)

## Built With

- [Astro](https://astro.build/) (static site generation & Content Collections)
- [Tailwind CSS](https://tailwindcss.com/) (`@tailwindcss/vite` & `@tailwindcss/typography`)
- Automated static deployment via GitHub Actions → Cloudflare Pages

## Highlights

- **SysAdmin Workbench (Blue Edition)** theme with Deep Midnight Navy dark mode default and persistent Light/Dark toggle
- **Interactive Resume (`/resume`)** with embedded 2-page PDF viewer, direct download, and accessible plain-text summary
- **Markdown Blog (`/blog`)** powered by Astro Content Collections (`src/content/blog/*.md`)
- **SEO & Discoverability** with generated `/robots.txt`, `/sitemap.xml`, `/llms.txt`, OpenGraph metadata, and Schema.org JSON-LD

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
