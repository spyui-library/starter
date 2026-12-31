# Spy UI Starter

Twenty-four MIT-licensed React UI components from [Spy UI](https://spyui.online), including loaders, forms, AI inputs, buttons, cards and text effects.

This repository is separate from the private Spy UI application. Only the twenty-four approved component source files are included in the MIT grant. Other Spy UI components, templates, branding, visual assets and private code are not included.

## Start here

| File Upload | AI Input Search | Fingerprint Auth Button |
| --- | --- | --- |
| ![Rendered file upload UI](previews/file-upload.png) | ![Rendered prompt input UI](previews/ai-input-search.png) | ![Rendered fingerprint button UI](previews/fingerprint-auth-button.png) |

These are front-end UI components: they do not implement a file storage backend, AI service, or biometric authentication.

## Install in a shadcn/ui project

Initialize [shadcn/ui](https://ui.shadcn.com/docs/installation) in a React/TypeScript and Tailwind CSS project. The project should provide React/ReactDOM and the standard shadcn `@/lib/utils` `cn` helper. Some registry items install `motion` and/or `lucide-react` automatically. If manually copying those files, install the indicated dependencies.

```bash
npx shadcn@latest add spyui-library/starter/file-upload
npx shadcn@latest add spyui-library/starter/ai-input-search
npx shadcn@latest add spyui-library/starter/fingerprint-auth-button
```

The website registry is available at [registry.json](https://spyui.online/r/starter/registry.json). Example direct item install:

```bash
npx shadcn@latest add https://spyui.online/r/starter/file-upload.json
```

## Standalone showcases

Explore nine additional curated repositories. Each includes its own source, instructions, preview and license/attribution notices; their standalone demo assets are neutral replacements rather than private or third-party media.

| Showcase | Source | Live demo |
| --- | --- | --- |
| Expandable Screen | [GitHub](https://github.com/spyui-library/expandable-screen) | [Spy UI](https://spyui.online/components/expandable-screen) |
| App Download CTA | [GitHub](https://github.com/spyui-library/app-download-cta) | [Spy UI](https://spyui.online/blocks/app-download-cta) |
| Circle Reveal Section | [GitHub](https://github.com/spyui-library/circle-reveal-section) | [Spy UI](https://spyui.online/blocks/circle-reveal-section) |
| Yugha — Minimalist Developer Portfolio | [GitHub](https://github.com/spyui-library/yugha-portfolio) | [Spy UI](https://spyui.online/templates/yugha-portfolio) |
| Nexa Mac Showcase | [GitHub](https://github.com/spyui-library/nexa-mac-showcase) | [Spy UI](https://spyui.online/blocks/nexa-mac-showcase) |
| Split Layout | [GitHub](https://github.com/spyui-library/hero-section-split) | [Spy UI](https://spyui.online/blocks/hero-section-split) |
| Typography Marquee | [GitHub](https://github.com/spyui-library/typography-marquee-hero) | [Spy UI](https://spyui.online/blocks/typography-marquee-hero) |
| Cinematic Media Card | [GitHub](https://github.com/spyui-library/cinematic-media-card) | [Spy UI](https://spyui.online/components/cinematic-media-card) |
| Parallax Depth Card | [GitHub](https://github.com/spyui-library/parallax-depth-card) | [Spy UI](https://spyui.online/components/parallax-depth-card) |

## Migrating from the original standalone repositories

The original 15 standalone items remain available in this combined Starter under their existing names and MIT terms. Use `npx shadcn@latest add spyui-library/starter/<item>` or `npx shadcn@latest add https://spyui.online/r/starter/<item>.json`. The old individual repository URLs may no longer be public.

## Loading states (original 12)

- [ai-loading](components/ai-loading.tsx) · [live preview](https://spyui.online/components/ai-loading)
- [ring-loader](components/ring-loader.tsx) · [live preview](https://spyui.online/components/ring-loader)
- [core-loader](components/core-loader.tsx) · [live preview](https://spyui.online/components/core-loader)
- [dots-loader](components/dots-loader.tsx) · [live preview](https://spyui.online/components/dots-loader)
- [bars-loader](components/bars-loader.tsx) · [live preview](https://spyui.online/components/bars-loader)
- [dual-loader](components/dual-loader.tsx) · [live preview](https://spyui.online/components/dual-loader)
- [sweep-loader](components/sweep-loader.tsx) · [live preview](https://spyui.online/components/sweep-loader)
- [orbit-loader](components/orbit-loader.tsx) · [live preview](https://spyui.online/components/orbit-loader)
- [flip-loader](components/flip-loader.tsx) · [live preview](https://spyui.online/components/flip-loader)
- [cells-loader](components/cells-loader.tsx) · [live preview](https://spyui.online/components/cells-loader)
- [type-loader](components/type-loader.tsx) · [live preview](https://spyui.online/components/type-loader)
- [spiral-loader](components/spiral-loader.tsx) · [live preview](https://spyui.online/components/spiral-loader)

## Forms, cards, buttons and effects (12 additions)

- [file-upload](components/file-upload.tsx) · [live preview](https://spyui.online/components/file-upload)
- [ai-input-search](components/ai-input-search.tsx) · [live preview](https://spyui.online/components/ai-input-search)
- [fingerprint-auth-button](components/fingerprint-auth-button.tsx) · [live preview](https://spyui.online/components/fingerprint-auth-button)
- [graph-card](components/graph-card.tsx) · [live preview](https://spyui.online/components/graph-card)
- [pricing-card](components/pricing-card.tsx) · [live preview](https://spyui.online/components/pricing-card)
- [live-notifications](components/live-notifications.tsx) · [live preview](https://spyui.online/components/live-notifications)
- [attract-button](components/attract-button.tsx) · [live preview](https://spyui.online/components/attract-button)
- [flip-text](components/flip-text.tsx) · [live preview](https://spyui.online/components/flip-text)
- [cursor-card](components/cursor-card.tsx) · [live preview](https://spyui.online/components/cursor-card)
- [dynamic-image-reveal](components/dynamic-image-reveal.tsx) · [live preview](https://spyui.online/components/dynamic-image-reveal)
- [team-directory](components/team-directory.tsx) · [live preview](https://spyui.online/components/team-directory)
- [marker-text](components/marker-text.tsx) · [live preview](https://spyui.online/components/marker-text)

## Usage

```tsx
"use client"
import { DropZone } from "@/components/ui/file-upload"

export default function Example() {
  return <DropZone accept={["application/pdf"]} maxSizeMb={10} />
}
```

The component shows simulated progress and file validation; connect your own actual upload process.

## License

See [NOTICE](NOTICE) for the exact source-only scope and [LICENSE](LICENSE) for canonical MIT terms. The individual source files retain embedded MIT notices. Documentation preview images and branding are excluded; third-party package dependencies retain their respective licenses.
