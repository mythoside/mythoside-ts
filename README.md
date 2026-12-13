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
