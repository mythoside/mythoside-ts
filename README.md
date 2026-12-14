# Mythos

A local-first writing environment for novelists. Desktop app built with [Tauri v2](https://v2.tauri.app) and [Next.js](https://nextjs.org) (static export).

## Development

```bash
npm install
npm run tauri dev     # desktop app, starts the Next.js dev server for you
npm run tauri build   # installable bundles in src-tauri/target/release/bundle
```

On Linux, Tauri needs the WebKitGTK and build packages listed in the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/#linux).

## License

See [LICENSE.md](LICENSE.md).

Bundled third-party assets keep their own licenses:

- [Inter](https://rsms.me/inter/) and [Newsreader](https://github.com/productiontype/Newsreader) fonts: SIL Open Font License 1.1, in `public/Fonts/`.
- [Lucide](https://lucide.dev) icon shapes: ISC (with MIT for the icons that come from Feather), in `src/Components/LucideLicense.txt`.
