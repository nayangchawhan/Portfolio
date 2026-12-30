# Nayan — React portfolio

A responsive, light-themed portfolio built with React, Vite, and Lucide icons. Content is adapted from [the profile brief](./nayan_portfolio_profile.md).

## Run locally

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` directory to a static host.

## Edit

- Portfolio content, project data, and interactions: [src/main.jsx](./src/main.jsx)
- Expanded project case studies from [updated.md](./updated.md): [src/projects.js](./src/projects.js)
- Desktop cursor and hover effects: [src/CursorEffects.jsx](./src/CursorEffects.jsx)
- Pointer-reactive hero background: [src/HeroBackground.jsx](./src/HeroBackground.jsx)
- Colors, layouts, animations, and responsive styles: [src/styles.css](./src/styles.css)
- Page metadata: [index.html](./index.html)

Features include scroll reveals, hover interactions, animated CSS project illustrations, category filters, keyboard-accessible project dialogs, mobile navigation, and an email-copy action. Reduced-motion preferences are respected.

The header's moon/sun button switches between light and dark themes and remembers the choice locally. The final Memory Mix section is a shuffled six-pair matching game with move tracking, replay, and a locally saved personal best. These components live in [src/Playground.jsx](./src/Playground.jsx), with theme and game styles in [src/playground.css](./src/playground.css).

Project visuals are illustrative, not screenshots of deployed applications. Unconfirmed grades, employment, awards, and publication claims are intentionally omitted. Add verified project/demo URLs and a real resume before adding corresponding links. Email, GitHub, LinkedIn, and community links use the supplied profile details.
