# Conventions

How this codebase is organized, and the rules that keep it consistent.

## Architecture overview

This project uses a **hybrid feature-based architecture with a shared UI layer and a token-driven design system**. It is a small Vite + React + TypeScript application.

- **Pages** compose features and coordinate data shared by those features.
- **Features** own domain-specific UI, behavior, and private implementation details.
- **Shared UI components** provide reusable, feature-independent visual building blocks.
- **Design system** provides primitive and semantic tokens, global defaults, and locally scoped component styles.
- **API and hooks** separate network requests from React state and presentation.

## Folder structure

```text
src/
  main.tsx       # Entry: loads global styles, renders App
  App.tsx        # Renders the page and any app-level providers
  pages/         # Pages: compose features and own shared data
  features/      # One folder per page section, with its private components
  components/    # Shared, feature-independent UI (Button, Container, Logo, …)
  hooks/         # Generic custom hooks (useFetch, useCarousel)
  api/           # Fetch client and typed request functions
  types/         # Shared API contracts and types
  styles/        # Design tokens (primitives, semantics) and global CSS
  assets/        # Images and logos
```

Each component, feature and page gets its own folder with its `.tsx` file and its CSS Module if it needs one. Shared components and features also have an `index.ts` for their public exports. A feature keeps its private child components in a `components/` subfolder (for example `features/product-collection/components/ProductCard/`), with no `index.ts`.

`main.tsx` initializes the application. `App.tsx` renders `HomePage` and any necessary application-wide providers. A separate routing dependency is not required for one page.

### Colocation and ownership

Keep files close to the code that owns them. Start local and promote to a shared location only when there is a concrete reuse requirement or an independently reusable responsibility.

| Item                                     | Location                                                      |
| ---------------------------------------- | ------------------------------------------------------------- |
| Generic Button or Card                   | `components/`                                                 |
| Custom hooks (`useFetch`, `useCarousel`) | `hooks/`, even when only one component uses them so far       |
| Props used by one component              | The component's own file (or adjacent type file if warranted) |
| Shared API response contract             | `types/`                                                      |
| Feature-only type                        | Inside the owning feature                                     |
| Images and logos                         | `assets/`, even when one feature uses them (see below)        |

Import images (`import heroImage from "@/assets/hero/hero-vuebotanic.jpeg"`): Vite fingerprints the file, and a missing file fails the build. A purely decorative image is a CSS background in the owning CSS Module (`url("@/assets/decor/l-leaves.png")`), which Vite checks the same way. The favicon is linked from `index.html` to `src/assets/`. `public/` (at the project root) is only for files that must keep a fixed, unhashed URL, such as `robots.txt`.

Do not create empty directories, sample resources, or barrels before they are needed.

## Dependency boundaries

Higher-level UI layers consume lower-level layers, not the reverse:

```text
App → Pages → Features → Shared UI
               ↓           ↓
          API / hooks / types (according to the rules below)

All UI layers consume the shared design system through CSS.
```

| Layer         | May import from                                                          | Must not                                                                                   |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `components/` | Shared UI, generic hooks, generic types                                  | Call the API, depend on domain-specific types, features, or pages                          |
| `hooks/`      | Generic hooks and generic types                                          | Know about specific endpoints, features, or pages                                          |
| `api/`        | Other API utilities and shared API/domain types                          | Render UI, import React, hooks, features, or pages                                         |
| `types/`      | Other compatible shared types                                            | Depend on runtime UI, hooks, or features                                                   |
| `assets/`     | Nothing: static files only, imported by any UI layer                     | Hold code                                                                                  |
| `features/`   | Shared UI, generic hooks, API functions, shared types, own feature files | Import pages, depend on another feature's private implementation, or call `fetch` directly |
| `pages/`      | Public feature exports, shared UI, hooks, API, types, own page files     | Implement low-level network logic or reusable UI internals                                 |
| `App.tsx`     | Pages and necessary app-level providers                                  | Own feature-specific business logic                                                        |

Dependencies between features should be avoided by default. If genuinely necessary, use a deliberately exposed public interface and prevent circular dependencies. Page composition is preferred for coordinating independent features.

Use named exports and explicit public entry points for shared components and features. Do not export private implementation details through barrels. Avoid importing a barrel from its own internal files when doing so could create a circular dependency.

## Component architecture

### Shared UI components

Shared components are reusable across unrelated features. They accept data and callbacks through typed props and are independent of API response shapes and domain logic. They may own local UI behavior, accessibility, styling variants, and interaction state.

Examples: `Button`, `Card`, `Container`, `Logo`, `SectionHeading`.

### Icons

Use Phosphor icons (`import { ArrowRightIcon } from "@phosphor-icons/react"`) directly where needed; don't hand-draw SVG icons or wrap Phosphor in a shared `Icon` component. Icons inherit size (`1em`) and color (`currentColor`) from the surrounding text, so style the parent with semantic tokens. Mark decorative icons `aria-hidden="true"`.

### Feature components

Feature components understand their domain, compose shared UI, and own feature-specific behavior and presentation. Keep private child components inside the feature. Expose the feature's public section or entry component through its `index.ts`.

Examples: `SiteHeader`, `HeroSection`, `PartnersSection`, `FeaturedProductSection`, `PillarsSection`, `ProductCollectionSection`, `ProductCard`.

### Composition and extraction

- Compose smaller components rather than duplicating their behavior or presentation.
- Extract a component when it has a meaningful responsibility, repeated UI pattern, independent behavior, or complex isolated layout.

- Use native HTML semantics: links navigate, buttons perform actions, and heading levels reflect document structure.
- Use stable keys when rendering lists. Prefer stable identifiers from the API over array indexes.
- Keep state local to its owner; lift it to the nearest common parent only when multiple components need it. Derive values from existing props/state when possible rather than duplicating state.

## Styling

### Dependency hierarchy

```text
Primitive tokens (primitives.css)
          ↓ referenced by
Semantic tokens (semantics.css)
          ↓ consumed by
    ┌─────┴──────┐
Global CSS    CSS Modules
    └─────┬──────┘
      React UI
```

`src/main.tsx` imports `primitives.css`, then `semantics.css`, then `global.css`, once. Define default theme tokens on `:root` so they are globally accessible to CSS Modules without importing the token files into individual modules. Each component imports its own CSS Module.

CSS Modules scope class names locally; the CSS custom properties remain globally accessible through the cascade. Global selectors and inherited styles can still affect components.

### Primitive vs. semantic tokens

|                  | Primitive                                     | Semantic                                                       |
| ---------------- | --------------------------------------------- | -------------------------------------------------------------- |
| Figma collection | Primitive                                     | Semantic                                                       |
| File             | `styles/tokens/primitives.css`                | `styles/tokens/semantics.css`                                  |
| Name describes   | The raw value                                 | Its intended purpose                                           |
| Examples         | `--color-gray-900`, `--space-4`, `--radius-8` | `--color-text-primary`, `--space-inset-md`, `--radius-control` |
| Contains         | Raw design values                             | Aliases to primitive tokens                                    |
| Used by          | Semantic tokens                               | Global CSS and CSS Modules                                     |

Primitive categories include color palettes, font families, font sizes, font weights, line heights, letter spacing, spacing scales, radii, border widths, shadows, and motion durations.

Semantic categories include brand, background, surface, text, border, interactive states, typography, layout spacing, shape, elevation, and motion. Define only categories and tokens needed by the Figma design or actual application.

### Global CSS

`global.css` defines application-wide defaults: resets, box sizing, body styles, default typography, heading/paragraph/link defaults, and accessible focus styling. It consumes semantic tokens and does not define design tokens.

### CSS Modules

Each component's `.module.css` owns its local layout, positioning, visual variants, interaction states, and responsive behavior. Use semantic tokens for reusable design values. Do not reference primitives directly from component modules or global styling. Avoid hard-coded colors, typography, spacing, radii, and other values that belong to the design system.

One-off layout values, CSS keywords, structural dimensions, grid definitions, and functional values may remain local when they do not represent a reusable design decision. Do not tokenize every CSS declaration.

### Generic async hook

`hooks/useFetch.ts` is endpoint-agnostic. Its contract is `useFetch(fetcher)` returning `{ data, error, loading, reload }`. The fetcher accepts an `AbortSignal` and returns a promise of typed data.

- Use a stable fetcher reference: a module-level function, or `useCallback` for parameterized fetchers with appropriate dependencies.
- Abort superseded requests and requests on unmount; prevent stale responses from updating current state even if cancellation is not honored.
- Treat cancellation as cancellation, not as a user-facing error.
- Reload explicitly starts a new request; do not add automatic refetching or caching unless needed.
- Handle loading, success, error, and retry consistently. Account for React Strict Mode's development-only effect setup/cleanup cycle.

## Accessibility, responsiveness, and quality

- Use semantic landmarks, logical heading order, and meaningful image alternatives. Decorative images should use empty alt text.
- Ensure interactive controls are keyboard-accessible and have visible focus states. Maintain sufficient contrast and accessible names.
- Use responsive layouts based on the Figma design; avoid fixed assumptions about viewport size, text length, or product count. Verify content does not overflow narrow screens.
- Keep API content as text unless HTML rendering is explicitly required; never inject untrusted HTML without appropriate sanitization.
- Text over a photo sits on a scrim (`--color-background-overlay`). Check its contrast against the brightest photo pixels behind the text at every width, not only at the mockup's width: the crop changes what is behind the text.
- Prefer clear, direct implementations. Introduce memoization only when justified by actual rendering cost or a stable-reference requirement.
- Use the existing project's test tooling when available. Do not introduce a new test framework solely to satisfy an architectural convention.

## Architectural principles

| Principle                   | Application                                                                                                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DRY                         | Raw values live in primitives, meanings in semantics, request logic in the API client, and generic async behavior in `useFetch`. Avoid duplicating knowledge, not every superficially similar line. |
| Single responsibility       | Give components, hooks, and layers focused responsibilities.                                                                                                                                        |
| Open/closed                 | Extend meaningful behavior through composition and configuration rather than copying components.                                                                                                    |
| Dependency inversion        | `useFetch` depends on a fetcher contract, not a specific URL or network implementation.                                                                                                             |
| Composition                 | Build larger interfaces from smaller components when it improves clarity and reuse.                                                                                                                 |
| Colocation                  | Keep related files close to their owner.                                                                                                                                                            |
| Encapsulation               | Expose public interfaces and keep feature internals private.                                                                                                                                        |
| Unidirectional dependencies | Prevent circular dependencies and reverse layer dependencies.                                                                                                                                       |
| Progressive abstraction     | Extract abstractions when they solve a concrete problem.                                                                                                                                            |
| Design consistency          | Consume semantic tokens as the styling contract.                                                                                                                                                    |
| KISS / YAGNI                | Prefer the simplest implementation that meets current requirements.                                                                                                                                 |

These conventions guide implementation; they are not a reason to create unnecessary files or layers. Keep the assessment focused on its two content modules. When an architectural decision is not supported by current requirements, prefer the simpler option and document meaningful deviations.
