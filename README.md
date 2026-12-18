# Cameo by Roomtone

An interactive, responsive landing page for a fictional pocket projector, built with **HTML**, **CSS**, and **vanilla JavaScript** as a front-end portfolio project.

[Open the live demo](https://roomtone-cameo.vercel.app/)

![A person holds the Cameo projector against a blue sky and clouds, with interactive product cards on either side.](assets/img/og-cover.jpg)

## Overview

Cameo turns projector specifications into interactions. Visitors can compare what fits in different rooms, inspect the hardware, and see how moving a projector changes the size of the picture. The page pairs those demos with a conventional product comparison, FAQ, and preorder flow.

The checkout, newsletter, and social profiles are simulated. Reviews and ratings are fictional. The newsletter demo validates input in the browser and sends no email or form data.

## Features

- **Room carousel.** Compare projection surfaces, recommended distances, and picture sizes using drag, touch, or arrow controls.
- **Product viewer.** Switch between five views of the projector and read callouts tied to the selected face.
- **Projection simulator.** Change the room, distance, or image from a mock remote and see the projection update on the wall, ceiling, or tent canvas.
- **Product and support pages.** Compare specs, open the simulated checkout, read the FAQ, or navigate the standalone policy pages.

## Tech stack

- **HTML** for page structure and native form, dialog, and disclosure elements.
- **CSS** for responsive layouts, visual styling, and motion.
- **Vanilla JavaScript** for application state and event handling. The site runs directly in the browser without a build step or package installation.
- **WebP and JPEG** for site imagery. Plus Jakarta Sans is loaded from Google Fonts with a system-font fallback.

## Getting started

Use Python 3 and a modern browser. Clone or download the repository, then run the following from its root.

```sh
python -m http.server 5173 --bind 127.0.0.1
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173/). If `python` is unavailable, use `py -3` on Windows or `python3` on macOS and Linux.

## Project structure

| Path | Responsibility |
| --- | --- |
| [`index.html`](index.html) | Landing page, product demos, and form and dialog markup |
| [`styles.css`](styles.css) | Shared design tokens, layouts, breakpoints, and motion styles |
| [`main.js`](main.js) | Landing-page state and interactions, including the projection simulator |
| [`menu.js`](menu.js) | Mobile menu shared by all four pages |
| [`legal.js`](legal.js) | Policy-page table of contents, reading progress, and section links |
| [`terms.html`](terms.html), [`privacy.html`](privacy.html), [`cookies.html`](cookies.html) | Sample policies for the concept product |
| [`assets/`](assets/) | Optimized images and icons served with the site |
| [`docs/`](docs/) | Original product brief and image-generation notes in Russian |

## Implementation notes

- **Projection geometry.** The distance slider uses a 1.2:1 throw ratio to estimate the diagonal of a 16:9 image. A CSS `matrix3d()` transform maps the image to four points on the selected room photo. `ResizeObserver` recalculates that mapping when the scene resizes.
- **Loading and motion.** The hero serves different image variants at mobile and desktop widths. Images below the fold use lazy loading. `IntersectionObserver` triggers section reveals, and `prefers-reduced-motion` reduces animation for visitors who request it.
- **Progressive enhancement.** Page content is visible before JavaScript runs. The newsletter controls become available only after their handlers are registered. The email field has no submission name, so it cannot appear in a native form request.

## Verification

To check JavaScript syntax, run the following with Node.js installed.

```sh
node --check main.js
node --check menu.js
node --check legal.js
```

For a browser smoke test, open the site at desktop and phone widths. Try the room carousel, product views, distance slider, FAQ, and policy links. Submit the newsletter demo with an invalid address, then with an address such as `reader@example.com`. With JavaScript disabled, verify that the page content is readable and the newsletter controls are disabled.

## Deployment

Publish the committed files to a static host with `index.html` as the entry point. Relative page and asset URLs support hosting under a repository subpath. After the public URL is available, set the `og:image` metadata in `index.html` to the absolute URL of `assets/img/og-cover.jpg` for social previews.

## Copyright

© 2026 Dmytro Zhuravlov. All rights reserved. See [LICENSE](LICENSE).
