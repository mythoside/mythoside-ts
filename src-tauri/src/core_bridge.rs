//! The bridge between the web view and mythoside-core. The engine is linked
//! into this process, so a request is a plain function call rather than a
//! line over a sidecar's stdio.

use mythoside_core::rpc::{dispatch, Notifier};
use mythoside_core::watcher::WatcherState;
use serde_json::Value;

/// Methods that need a long-lived process to be useful. The engine's watcher
/// reports file changes as lines on stdout, which nothing reads in-process,
/// so these stay off until change events are bridged to the web view.
const UNSUPPORTED_METHODS: [&str; 2] = ["start_watching", "stop_watching"];

/// Runs one engine method, such as `list_series` or `list_books`, with its
/// JSON params, and returns its JSON result. Errors come back as the engine's
/// own message. The work runs on a blocking thread because every method reads
/// or writes files.
#[tauri::command]
pub async fn core_request(method: String, params: Value) -> Result<Value, String> {
  if UNSUPPORTED_METHODS.contains(&method.as_str()) {
    return Err(format!("{method} isn't available in the desktop app yet"));
  }

  tauri::async_runtime::spawn_blocking(move || {
    // Neither is used by the methods above: the watcher state only matters to
    // start_watching and stop_watching, and the notifier only to the watcher.
    let watcher_state = WatcherState::default();
    let notifier = Notifier::default();
    dispatch(&method, params, &watcher_state, &notifier)
  })
  .await
  .map_err(|failure| failure.to_string())?
}
