# Dikshita D. Girase — Portfolio

A responsive, data-driven portfolio for a frontend developer with 2+ years of experience in React.js, Angular, JavaScript, TypeScript, and Shopify Liquid. Built with React, Vite, CSS custom properties, Lucide icons, and Framer Motion.

## Run locally

1. Install Node.js (LTS).
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production bundle in `dist/`; `npm run preview` serves that bundle locally.

## Project map

### Root and public files

- `package.json` — dependencies and dev/build/preview scripts.
- `vite.config.js` — Vite React plugin and production build settings.
- `index.html` — document entry, title, description, social metadata, font hints, and favicon reference.
- `public/favicon.svg` — lightweight site icon.
- `public/images/` — location for optimized public image files.
- `public/Dikshita-Resume.pdf` — add the real resume here before publishing; no resume was provided, so a fake document is intentionally not generated.

### `src/`

- `App.jsx` — page composition, theme state, and page-level entrance motion.
- `main.jsx` — React root and global stylesheet entry.
- `assets/images/` — imported profile and editorial images.
- `assets/icons/` — local icon assets when needed.
- `assets/projects/` — project-specific imagery and artwork.
- `assets/fonts/` — self-hosted font files, if desired.
- `components/common/Button.jsx` — reusable CTA/link button with arrow treatment.
- `components/common/Container.jsx` — consistent responsive content width.
- `components/common/SectionTitle.jsx` — reusable numbered section heading.
- `components/common/Reveal.jsx` — intersection-observer reveal wrapper.
- `components/layout/Navbar.jsx` — responsive navigation and mobile menu.
- `components/layout/ThemeToggle.jsx` — accessible light/dark theme control.
- `components/layout/Footer.jsx` — closing navigation, socials, and copyright.
- `components/ui/ProjectCard.jsx` — reusable project card with CSS-generated visual.
- `components/ui/SkillCard.jsx` — categorized skill group card.
- `components/ui/SocialLinks.jsx` — email and verified social destinations.
- `sections/Hero.jsx` — name, role, intro, primary actions, and animated abstract visual.
- `sections/About.jsx` — professional introduction and experience highlights.
- `sections/Experience.jsx` — experience timeline.
- `sections/Skills.jsx` — categorized technical skills.
- `sections/Projects.jsx` — featured and academic project grids.
- `sections/ShopifyProjects.jsx` — Shopify experience and capabilities.
- `sections/Education.jsx` — education and optional certifications.
- `sections/Contact.jsx` — email CTA and social links.
- `data/personalInfo.js` — name, intro, email, location, and social URLs.
- `data/skills.js` — skills organized by category.
- `data/projects.js` — featured, Shopify, and academic project copy.
- `data/experience.js` — experience timeline content.
- `data/education.js` — education and certification content.
- `hooks/useTheme.js` — theme preference, persistence, and browser theme color.
- `hooks/useScrollAnimation.js` — one-time Intersection Observer visibility state.
- `styles/variables.css` — light/dark design tokens.
- `styles/global.css` — component styling, page layout, typography, and interaction states.
- `styles/animations.css` — reveal, float, marquee, and reduced-motion behavior.
- `styles/responsive.css` — shared responsive spacing rules; page-specific breakpoints are grouped in `global.css`.
- `utils/constants.js` — navigation and public asset constants.

## Personalize before publishing

- Replace `your.email@example.com` and add verified LinkedIn/GitHub profile URLs in `src/data/personalInfo.js`. Unset social links are not rendered.
- Review copy in `src/data/` and add verified employer, project, date, education, and certification details. No unprovided employers, metrics, or project destinations have been invented.
- Add the actual resume as `public/Dikshita-Resume.pdf` and add a download CTA if desired.
- Replace CSS-generated project artwork with optimized project screenshots in `public/images/` when available.
- If publishing under a custom domain, add the verified canonical URL and social preview image to `index.html`.

## Accessibility and performance

The page uses semantic landmarks, keyboard-visible focus, reduced-motion support, responsive layouts, CSS artwork instead of large raster placeholders, and client-side theme persistence. Google Fonts are optional; system fallbacks are defined in CSS.
