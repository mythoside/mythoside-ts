import { IsDesktopApp } from "@/Platform";

/**
 * Calls one mythoside-core method through the `core_request` Tauri command.
 * Rejects outside the desktop app, where there is no engine to call, and with
 * the core's own message when the method fails.
 */
export async function CallCore<Output>(Method: string, Params: Record<string, unknown> = {}): Promise<Output> {
  if (!IsDesktopApp()) throw new Error("The manuscript engine only runs in the desktop app.");
  // Loaded on demand so the static export never evaluates the Tauri bridge.
  const { invoke } = await import("@tauri-apps/api/core");
  return invoke<Output>("core_request", { method: Method, params: Params });
}
