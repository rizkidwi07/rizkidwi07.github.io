# Portfolio: Rizki Dwi Sya'bana Nugraha

Astro + Tailwind CSS v4, deployed to GitHub Pages at https://rizkidwi07.github.io
Two languages: English at `/`, Indonesian at `/id/`.

## Run locally
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # outputs to dist/

Requires Node 22.23.4 or newer.

## Where things live
- UI text (both languages): `src/i18n/ui.ts`
- Experience, education, organizations, skills, credentials (both languages): `src/i18n/profile.ts`
- Home page sections: `src/components/Home.astro`; case study layout: `src/components/CaseStudy.astro`
- Projects, English: `src/content/projects/*.md`; Indonesian translations: `src/content/projects-id/*.md` (same file name)
  The Indonesian file only holds the fields that change (title, summary, period, role, metric label); stack, links, and order come from the English file.
- Screenshots and charts: `src/assets/projects/<project-id>/`; captions in `src/data/gallery.ts` (EN) and `src/data/gallery-id.ts` (ID)
- Architecture diagrams: `src/data/diagrams.ts` (EN) and `src/data/diagrams-id.ts` (ID)
- Motion (scroll reveal, counters, progress bar, parallax): `src/scripts/motion.ts`; colors and effects: `src/styles/global.css`
- Profile photo: `src/assets/profile/rizki.jpg`
- CV files: `public/cv/Rizki-Dwi-Syabana-Nugraha-CV.pdf` (English) and `...-CV-ID.pdf` (Indonesian)
- Link preview image: `public/og-image.png` (1200 x 630)

## Add a project
1. Create `src/content/projects/<id>.md` (frontmatter + body).
2. Create `src/content/projects-id/<id>.md` with the Indonesian translation.
3. Optionally add images and captions to the gallery files.

## Deploy
Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub Pages.
