# Iqtedar Hassan — Portfolio

A premium single-page developer portfolio for **Iqtedar Hassan**, a Software Engineering student and full-stack developer at Riphah International University. The site presents academic background, selected projects, technical skills, certificates, and a working contact/resume flow — built with a fast, dependency-light Vite + vanilla JavaScript stack.

## Features

- **Responsive single-page layout** — hero, about, experience, projects, tech stack, education timeline, certificates, and contact sections in one smooth-scrolling page.
- **Dark / light theme** — follows system preference on first visit, toggles instantly, and persists the choice in `localStorage`.
- **Circular scroll progress indicator** — SVG ring with percentage readout at bottom-right; updates via `requestAnimationFrame` and respects `prefers-reduced-motion`.
- **Animated project & skills grids** — project cards with verified GitHub links and category skill cards, rendered from data modules.
- **Resume view & download** — opens the PDF in a new tab or downloads it directly from `public/resume.pdf`.
- **Certificate links** — verified PDFs served from `public/certificates/`.
- **Contact form** — validates input and opens a pre-filled email draft (no backend required).
- **Accessibility** — skip link, ARIA-labelled progressbar/navigation, visible focus states, active-section tracking, and reduced-motion support.
- **GSAP scroll animations** — hero entrance, floating chips, and scroll-triggered reveals (disabled under reduced-motion).

## Technologies used

| Layer | Technology |
|---|---|
| Build tool | [Vite](https://vite.dev/) |
| Languages | HTML5, CSS3, vanilla JavaScript (ES modules) |
| Animation | [GSAP](https://gsap.com/) + ScrollTrigger |
| Icons | [Lucide](https://lucide.dev/) |
| Styling | Hand-written CSS with custom properties / design tokens |

### Dependencies

```json
{
  "dependencies": {
    "gsap": "^3.15.1",
    "lucide": "^1.89.0"
  },
  "devDependencies": {
    "vite": "^8.4.0"
  }
}
```

## Project structure

```
Portfolio/
├── index.html                  # Entry page (hero, sections, footer)
├── package.json
├── vite.config.js
├── vercel.json                 # Optional SPA rewrite for Vercel hosting
├── public/                     # Static assets served at site root
│   ├── favicon.svg
│   ├── resume.pdf
│   ├── certificates/           # JavaScript / HTML / CSS certificate PDFs
│   └── images/
│       ├── profile.jpg
│       └── projects/           # Project preview images
└── src/
    ├── main.js                 # Bootstraps all modules
    ├── css/
    │   ├── style.css           # Design tokens, base styles, sections
    │   ├── responsive.css      # Tablet/mobile breakpoints, reduced motion
    │   └── animations.css      # Reveal helpers
    └── js/
        ├── theme.js            # Theme init + toggle + persistence
        ├── navigation.js       # Mobile menu, active-link tracking, back-to-top
        ├── projects.js         # Project data + card rendering
        ├── skills.js           # Tool/technology categories + rendering
        ├── contact.js          # Form validation → mailto draft
        ├── icons.js            # Lucide icon registration
        ├── animations.js       # GSAP entrance + ScrollTrigger animations
        └── scroll-progress.js  # Circular scroll progress ring
```

## Installation

**Prerequisites:** Node.js 20 or newer and npm.

```bash
# Clone the repository
git clone https://github.com/Iqtedar-Hassan/My-Portfolio.git
cd My-Portfolio

# Install dependencies
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Build for production

```bash
npm run build     # outputs production bundle to dist/
npm run preview   # serves the production build locally
```

## Content & assets

- Profile photo: `public/images/profile.jpg`
- Résumé PDF: `public/resume.pdf` (View / Download actions in the hero and navigation)
- Certificates: `public/certificates/` — linked from the Certificates section
- Project previews: `public/images/projects/`, referenced from `src/js/projects.js`
- A project repository or live-demo link is only added after the URL has been verified.

## Author

**Iqtedar Hassan** — Software Engineering Student · Full Stack Developer · Problem Solver

- GitHub: [https://github.com/Iqtedar-Hassan/](https://github.com/Iqtedar-Hassan/)
- Email: iqtedar555@gmail.com
- LinkedIn: [https://www.linkedin.com/in/iqtedar-hassan/](https://www.linkedin.com/in/iqtedar-hassan/)

---

© Iqtedar Hassan. All rights reserved.
