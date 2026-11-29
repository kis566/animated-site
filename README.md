# Kishan Verma — App & Web Developer

A personal portfolio showcasing selected client work, a considered development process, and an interactive introduction to Kishan Verma.

**Live site:** [kis566.github.io/animated-site](https://kis566.github.io/animated-site/)

## Overview

The portfolio is designed to feel polished and expressive while keeping the work easy to explore. It features a custom animated hero, a draggable ID-card portrait, live project previews, and a concise four-step overview of the build process.

### Highlights

- Responsive layouts for desktop and mobile
- Interactive ID card with pointer-driven motion and drag interaction
- Animated sections and scroll-based reveals
- Reduced-motion support
- Selected client projects linked to their live websites
- Automatic GitHub Pages deployment through GitHub Actions

## Selected work

| Project | Description | Live website |
| --- | --- | --- |
| **M.Com Designer Wali** | Bespoke fashion and tailoring atelier | [Visit site](https://kis566.github.io/M.Com_Designer_Wali/) |
| **Etch & Code** | Web design and development agency | [Visit site](https://kis566.github.io/etch-code/) |
| **CodeShalaByKMFL** | Coding education, developer tools, and student resources | [Visit site](https://kis566.github.io/CodeShalaByKMFLofficial/) |

## Built with

- [React](https://react.dev/) for the user interface
- [Vite](https://vite.dev/) for development and production builds
- [Framer Motion](https://motion.dev/) for interaction and animation
- CSS for responsive layouts and visual styling

## Run locally

**Requirements:** Node.js 22 or later and npm.

```bash
git clone https://github.com/kis566/animated-site.git
cd animated-site
npm ci
npm run dev
```

Vite prints the local development URL in the terminal after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Deployment

Every push to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`. It installs dependencies, builds the site, and deploys the `dist/` directory to GitHub Pages. The workflow can also be started manually from the repository’s **Actions** tab.

To enable deployment, configure **Settings → Pages → Build and deployment → Source** as **GitHub Actions**.

## Contact

Find Kishan on [GitHub](https://github.com/KIS566).
