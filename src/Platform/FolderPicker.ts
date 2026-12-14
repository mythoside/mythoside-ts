/** True inside the Tauri window; false in a plain browser, such as `npm run dev`. */
export function IsDesktopApp(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

/**
 * Asks for one folder with the system's own dialog. Resolves to its path, or to
 * undefined when the writer cancels or the page is not running in the desktop app.
 */
export async function PickFolder(Title: string): Promise<string | undefined> {
  if (!IsDesktopApp()) return undefined;
  // Loaded on demand so the static export never evaluates the Tauri bridge.
  const { open } = await import("@tauri-apps/plugin-dialog");
  const Picked = await open({ directory: true, multiple: false, title: Title });
  return typeof Picked === "string" ? Picked : undefined;
}
