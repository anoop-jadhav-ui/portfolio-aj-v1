<!-- Replace [YOUR_PORTFOLIO_LOGO_URL] with the URL of your portfolio logo -->
<div align="center">
  <img src="https://anoopjadhav.in/images/readme/githubReadmeHeader.png" alt="Portfolio Logo">
</div>

# Portfolio Web App

Welcome to my portfolio web app, showcasing my projects, skills, and experiences! This web application serves as a central hub to highlight my work and provides a way for potential employers or collaborators to get in touch with me.

🚀 [Click here to view the final app](https://anoopjadhav.in)

## Tech Stack

![React Icon](https://img.icons8.com/color/48/000000/react-native.png)
![Typescript Icon](https://img.icons8.com/color/48/000000/typescript.png)
![SCSS Icon](https://img.icons8.com/color/48/000000/sass.png)
![Firebase Icon](https://img.icons8.com/color/48/000000/firebase.png)

## Features

- **Latest Blogs**
- **Project Showcase**
- **Skills and Expertise**
- **Contact Section**

## Portfolio design

The redesigned interface uses a dark gallery layout with oversized Archivo
typography, warm orange accents, illustrated project panels, expandable career
entries, and responsive navigation. The light theme remains available.
UI UX Pro Max supplied the design and accessibility guidance:
https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.

Project artwork is illustrative, not a screenshot of the linked application.
The portrait, profile data, article feed, contact form, and CV download flow
remain connected to their existing sources. Profile feature toggles control
the visible sections and navigation. The Archivo variable font is self-hosted
in `public/fonts/`; its license is included alongside it.

## Setup and Commands

Use Node.js 24 LTS (24.24.0 or newer within Node 24) and Yarn Classic 1.22.19.
Volta users automatically use the versions pinned in `package.json`.

Use the following commands to work with this project:

```bash
# Install dependencies
$ yarn install --frozen-lockfile

# Run the development server
$ yarn dev

# Run the Vite server in production mode
$ yarn start

# Build for production
$ yarn build

# Run unit tests with coverage
$ yarn test --coverage

# Audit runtime and development dependencies
$ yarn audit
```

Dependency updates must keep `package.json` and `yarn.lock` together. After
upgrading, run `yarn audit`, `yarn lint`, `yarn vitest run`, and `yarn build`.

The Yarn resolutions keep all Vite consumers on the compatible Vite 7 release
line (avoiding a Yarn Classic linking error) and patch the `parse5` dependency
used only by `vitest-preview`'s jsdom type definitions. Those definitions use
the unchanged `Token.Location` type; runtime HTML parsing uses jsdom's own
patched dependency.

## Profile data

Production waits for the Firebase profile before rendering profile content.
If the request fails or the snapshot is empty, the app logs the failure and
displays `src/data/testData.json` instead. Development uses this local snapshot
without calling Firebase. The snapshot was refreshed from Firebase on
2026-12-24; update it alongside future profile edits to keep offline content current.

## Blog articles

Articles are fetched from the blog's public RSS feed at build time, not through
Hashnode GraphQL. No Hashnode Pro subscription or API token is needed.

`yarn dev`, `yarn start`, and `yarn build` refresh `public/articles.json` before
starting. The browser loads this same-origin snapshot, avoiding cross-origin RSS
requests. The generated file is ignored by Git and included in Vite's production
output. Builds need network access and fail explicitly if the feed cannot be
fetched or parsed.

Set `VITE_HASHNODE_BLOG_URL` in `.env.local` (or your deployment environment) to
the public blog URL, such as `https://blog.anoopjadhav.in`, not the mail API URL.
This blog URL is also the default when the variable is unset.

To refresh manually, run `yarn articles:fetch` (production environment files) or
`yarn articles:fetch development`. The latest six articles are stored and the
existing UI displays three. New posts appear after the next build/deployment;
`yarn preview` serves the already-built snapshot and does not refresh it.

<div align="center">
  <img src="https://anoopjadhav.in/images/readme/githubReadmeFooter.png" alt="Portfolio Logo">
</div>
