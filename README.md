# Spy UI Starter

Twelve MIT-licensed, animated React components from [Spy UI](https://spyui.online): AI Loading and eleven loading indicators.

This repository is separate from the private Spy UI application. Only the twelve listed component files are included in the MIT grant; other Spy UI components, templates, branding, assets and private code are not included.

## Install in a shadcn/ui project

Initialize a React/TypeScript project with [shadcn/ui](https://ui.shadcn.com/docs/installation). The project should have React and the standard `@/lib/utils` `cn` helper (used by the loaders).

After this repository and the public starter registry are published, install a component:

```bash
npx shadcn@latest add spyui-library/starter/ai-loading
npx shadcn@latest add spyui-library/starter/spiral-loader
```

The corresponding JSON registry is also served at `https://spyui.online/r/starter/registry.json`, with individual item URLs such as `https://spyui.online/r/starter/ai-loading.json`.

Alternatively, copy the chosen file from `components/` into your existing project. The files have no dependencies beyond React and the standard shadcn utility helper. Preserve the included license notices when redistributing them.

## Components

- [ai-loading](components/ai-loading.tsx)
- [ring-loader](components/ring-loader.tsx)
- [core-loader](components/core-loader.tsx)
- [dots-loader](components/dots-loader.tsx)
- [bars-loader](components/bars-loader.tsx)
- [dual-loader](components/dual-loader.tsx)
- [sweep-loader](components/sweep-loader.tsx)
- [orbit-loader](components/orbit-loader.tsx)
- [flip-loader](components/flip-loader.tsx)
- [cells-loader](components/cells-loader.tsx)
- [type-loader](components/type-loader.tsx)
- [spiral-loader](components/spiral-loader.tsx)

## License

See [NOTICE](NOTICE) for the exact component scope and [LICENSE](LICENSE) for the canonical MIT terms. The individual component files also include the MIT copyright and permission notice.
