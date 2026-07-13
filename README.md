# Rafik — Portfolio

A modern, animated personal portfolio website built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

## Features

- Fully responsive, dark-themed design with a gradient / glassmorphism aesthetic
- Smooth entrance and scroll-reveal animations (Framer Motion)
- Sticky navbar with scroll-aware styling and an animated mobile menu
- Animated hero with floating stat card, gradient text, and background blobs
- Scrolling tech marquee
- About section with an animated experience timeline
- Projects grid with hover effects
- Animated skill bars
- Contact form with a success state
- Scroll progress indicator

## Tech Stack

| Purpose        | Tech                        |
| -------------- | --------------------------- |
| Framework      | React 19 + TypeScript       |
| Build tool     | Vite                        |
| Styling        | Tailwind CSS                |
| Animation      | Framer Motion               |
| Linting        | oxlint                      |

## Getting Started

Requires **Node.js 20.19+ or 22.12+** (see `.nvmrc`).

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run lint      # run the linter
```

## Customizing

All site content lives in `src/data.ts` — edit projects, skills, timeline,
social links, and stats there. Colors and animations are defined in
`tailwind.config.js`.

## Project Structure

```
src/
├── components/     # UI sections (Hero, About, Projects, Skills, Contact, ...)
├── animations.ts   # shared Framer Motion variants
├── data.ts         # site content
├── index.css       # Tailwind layers + global styles
└── App.tsx         # page composition
```
