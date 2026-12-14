@AGENTS.md

# CLAUDE.md

Mythos: a local-first desktop writing environment for novelists. Tauri v2 shell (`src-tauri/`) around a Next.js app exported as static files (`output: "export"`, no Node server at runtime).

## Commands

```bash
npm run tauri dev     # desktop app (starts the Next.js dev server itself)
npm run lint
npm run build         # type-checks and writes the static export to out/
cargo check --manifest-path src-tauri/Cargo.toml
```

Run `npm run build` rather than a bare `tsc --noEmit`: Next generates route types (`LayoutProps` etc.) during the build, and a bare `tsc` fails without them on a fresh checkout.

## Naming

Use **PascalCase for every name we choose**: folders (`src/Design/Tokens/`), file names (`Color.ts`, `Button.tsx`), enums and their members (`Color.InkMuted`), components, types, interfaces, functions, constants, and variables (`TextStyles`, `const Config`).

The only exceptions are names a tool, framework, or language fixes for us:

- **`src/`, `src/app/` and `public/`:** Next.js only looks for these lowercase folders.
- **Third-party license files shipped with the fonts:** keep the upstream name (`OFL.txt`).
- **Next.js route files and exports:** `page.tsx`, `layout.tsx`, `not-found.tsx` and the like, plus exports Next reads by name (`metadata`, `generateMetadata`, `generateStaticParams`, …).
- **`index.ts` barrel files:** importing a folder (`@/Design/Tokens`) only resolves a lowercase `index.ts`.
- **React hooks:** must start with `use` (`useSaveStatus`), or React's hook rules stop working.
- **Keys an API defines:** CSS properties in style objects (`fontSize`), JSON and config keys.
- **Config file names:** `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `package.json`.
- **Rust under `src-tauri/`:** follows Rust conventions (snake_case files and functions), which the compiler enforces with warnings.

## Design system

`DESIGN.md` is the design system. Its tokens live in code as enums in `src/Design/Tokens/`, imported from `@/Design/Tokens`. Components use these enums, never raw colors, sizes, or font values. When a value changes, change it in `DESIGN.md` and the enum together.
