# Vue Botanic: wellness landing page

A single-page wellness landing page built from a Figma design with React, TypeScript and Vite. Its two product sections load their content from a public API; the rest of the page is static design content.

[![Checkout live website](https://img.shields.io/badge/Checkout_live_website-2E7D32?style=for-the-badge&logo=netlify&logoColor=white)](https://3vue-challenge.netlify.app/)

## Getting started

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- pnpm 10

### Run locally

```bash
pnpm install
pnpm dev
```

Then open the URL Vite prints (by default http://localhost:5173). No environment variables or `.env` files are needed.

### Scripts

| Command        | What it does                                     |
| -------------- | ------------------------------------------------ |
| `pnpm dev`     | Start the dev server with hot reload             |
| `pnpm build`   | Type-check and build for production into `dist/` |
| `pnpm preview` | Serve the production build locally               |
| `pnpm lint`    | Run oxlint                                       |

## Specs

### Tech stack

- React 19 and TypeScript
- Vite 8
- CSS Modules with design tokens as native CSS custom properties
- Phosphor Icons (`@phosphor-icons/react`)
- oxlint

No router, state library or UI framework: it is one page.

### Page sections

| Section            | Content                                                                           |
| ------------------ | --------------------------------------------------------------------------------- |
| Header             | Logo, in-page navigation, search and cart buttons; a menu toggle on small screens |
| Hero               | Static headline, photo and two links                                              |
| Partners           | Static partner logos                                                              |
| Featured product   | API (`module2`): one product with title, subtitle, image and link                 |
| Pillars            | Static: four "Wellness without compromise" pillars                                |
| Product collection | API (`module1`): a carousel of products                                           |
| Footer             | Logo, the same navigation links, social links                                     |

### API

Content comes from one public endpoint, defined in [`src/api/client.ts`](src/api/client.ts):

```
https://code-interview-challenge-default-rtdb.firebaseio.com/modules.json
```

The page makes a single request and shares it between both product sections. It shows a loading message while waiting, and an error message with a retry button if the request fails. The static sections render straight away, whatever the state of the request.

### Project structure

```text
src/
  api/          fetch client and typed request for the content endpoint
  hooks/        useFetch (generic async state) and useCarousel
  components/   shared UI: Button, Container, Logo, SectionHeading
  features/     one folder per page section
  pages/Home/   composes the sections and owns the API request
  styles/       design tokens (primitives, semantics) and global CSS
  types/        shared types
  assets/       images and logos
```
