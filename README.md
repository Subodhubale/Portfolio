# Subodh Ubale — Portfolio

A responsive engineering portfolio for a System Engineer focused on Linux administration, data center operations, networking, cloud and DevOps. The site uses a light white-and-red visual system, a locally supplied portrait, custom CSS/SVG project artwork and a canvas particle introduction.

## Stack

- React, TypeScript and Vite
- Framer Motion for section and project transitions
- Lucide React icons
- CSS custom properties and responsive layouts

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host that supports Vite builds. Configure Vite's base path if deploying below a subpath.

## Assets and profile edits

- `public/assets/subodh-hero-red-white.png` is the supplied hero portrait. Replace it with an optimized image at the same path to keep the current layout.
- `public/assets/Subodh-Ubale-Resume.pdf` is the downloadable resume. Replace it with the updated PDF using that filename, or update the `resume` path in `src/data.ts` and the download filename in `src/App.tsx`.
- Edit `src/data.ts` to update contact details, skills, experience, education, certifications and project content. LinkedIn and GitHub links are omitted until verified profile URLs are available.
- Edit `src/App.tsx` for section structure and `src/styles.css` for colors, layout, motion and responsive behavior.

The portfolio and project previews do not rely on external image services.
