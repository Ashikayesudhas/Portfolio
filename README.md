# Ashika Y R — Portfolio

A modern, responsive portfolio website built with React.js, Tailwind CSS, and Framer Motion. It showcases About, Experience, Projects, Skills, Education, and Contact sections with smooth animations.

## Tech Stack
- React 18 (Create React App)
- Tailwind CSS 3
- Framer Motion (animations)
- React Icons
- React Router (base wrapper for future routes)

## Getting Started

1. Install dependencies
```bash
npm install
```

2. Start the development server
```bash
npm start
```
This will open the app at http://localhost:3000

3. Build for production
```bash
npm run build
```

## Customization
- Update content inside `src/components/` files.
- Colors and animations can be adjusted in `tailwind.config.js`.
- Global styles/utilities are in `src/index.css`.

## Sections
- `Navbar` — sticky top navigation with smooth scroll.
- `Hero` — intro, CTAs, and animated background.
- `About` — profile summary and highlights.
- `Experience` — detailed role at NUBIZNEZ PVT LTD.
- `Projects` — featured projects with filters.
- `Skills` — categorized skills with animated progress bars.
- `Education` — timeline of degrees.
- `Contact` — contact info and message form (simulated submit).
- `Footer` — quick links and scroll-to-top.

## Notes
- Replace placeholder GitHub link and add a real resume URL in `Hero.js` if desired.
- You can add your real photo by placing an image in `public/` and swapping the avatar in `Hero.js` and `About.js`.

## Deployment
Any static host works (Netlify, Vercel, GitHub Pages). Build with `npm run build` and deploy the `build/` folder.
