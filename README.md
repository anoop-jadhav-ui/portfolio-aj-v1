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

## Link interactions

Text links inherit their surrounding color and use the theme's `--primary-color`
on hover or keyboard focus, without underlines. Text-link labels and decorative
indicators should inherit the link color. Contact icons keep their original
primary/darker-hover palette. For linked cards, only the title and link actions
use the accent; descriptions and metadata retain their normal colors.
Button-styled navigation retains its button treatment.
Cards use `--link-hover-background` to keep accent-colored text readable on hover
and focus.

Use `reveal-link-icon` for decorative external-link indicators that appear on
hover or keyboard focus. They are hidden only for fine, hover-capable pointers;
touchscreens keep the indicators visible. Opacity preserves the icon's layout
space, so revealing it does not shift the text.

## Interactive caricature

The summary character uses a transparent WebP base (`caricature-base.webp`) and
one raster atlas (`caricature-faces.webp`) containing registered facial
expressions, blink frames, and the original pupils. SVG only positions and clips
these images; the eyebrows, mouth, and eyelids are not redrawn as vector shapes.
The artwork stays still: mouse and pen movement guide only the pupils.
It stays neutral during pointer tracking, smiles on hover/focus, and blinks once
on click, tap, or Enter/Space activation. Hovering or
focusing Download CV or Contact Me also draws its gaze and triggers a smile.

Natural blinking runs only while the character is visible and the tab is
active. Leaving the viewport or hiding the tab resets the interaction.
Reduced-motion mode disables gaze tracking, blinking (including on click), and
transitions while keeping the hover/focus smile. The character
has a screen-reader label but no visible text badge. No animation
runtime is downloaded.

The base is a 524-by-521 crop of the approved neutral artwork with its pupils
removed and its transparent bottom padding trimmed to sit flush on the baseline.
The base and facial overlay share the same aspect ratio.
The 800-by-800 atlas has four 200-by-200 columns (neutral, unused,
happy, empty) and three eye-state rows (open, half-closed, closed).
The fourth row holds two 24-by-24 pupil cutouts at `(0, 600)` and `(32, 600)`.
Facial frames overlay the master at `(224, 142)` using
`viewBox="64 0 524 521"`. Transparent eye openings reveal the pupils underneath;
closed lids cover them. Keep these coordinates when exporting replacement art
so the glasses, nose, jaw, and body do not jump between expressions.
Lash lines must be opaque in the atlas frames, not only in the base, so moving
pupils pass under them.

Derive expression edits from the base artwork and export the atlas losslessly
to keep skin tones consistent. Neutral and smile share balanced brows;
the smile uses closed lips and a small lower-lid lift instead of a separate
toothy-mouth render.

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
The landing page keeps its loading screen in place until the profile, enabled
section components, enabled article data, and both summary artwork assets are
ready. The portrait and face atlas are downloaded and decoded before the page
is revealed, so the hero background cannot appear without the character.
Artwork load/decode failures reach the page error boundary instead of revealing
a broken portrait; article failures retain their logged, empty-section fallback.
Decorative 3D assets and below-the-fold images remain deferred.
The loading screen plays the AJ monogram animation once (primary-colour ring,
text-colour letters), above the looping wordmark loader. The monogram comes from
`src/assets/aj-logo-animated-strip.svg`, which is inlined so it follows the site
theme. The drawing takes one second; only then do the "Loading" wordmark, its
bouncing dot and any visible message appear. With reduced motion they show at
once. The loader closes as soon as the page is ready, even if that is sooner.
The section navigation then becomes
available as a left sidebar on desktop and a compact drawer on mobile.
If the request fails or the snapshot is empty, the app logs the failure and
displays `src/data/testData.json` instead. Development uses this local snapshot
without calling Firebase. The overview summary was updated on 2026-12-28; the
remaining snapshot fields were last refreshed from Firebase on 2026-12-24.
Update it alongside future profile edits to keep offline content current.

## Résumé

The site serves `public/resume/Resume-AnoopJadhav.pdf` from the build. Replace
that file and redeploy to update the résumé. The download form still sends its
message through the mail API before starting the download.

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
