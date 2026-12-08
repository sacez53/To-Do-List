#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_opener::OpenerExt;

fn external_url(value: &str) -> Result<tauri::Url, String> {
    let url = tauri::Url::parse(value).map_err(|_| "Adresse invalide.")?;
    if url.scheme() != "https" || url.host_str().is_none() || !url.username().is_empty() || url.password().is_some() {
        return Err("Seuls les liens HTTPS sont autorisés.".into());
    }
    Ok(url)
}

#[tauri::command]
fn open_external(app: tauri::AppHandle, url: String) -> Result<(), String> {
    let url = external_url(&url)?;
    app.opener().open_url(url.as_str(), None::<&str>).map_err(|_| "Impossible d’ouvrir le navigateur.".into())
}

fn validate_export(filename: &str, content: &str) -> Result<(), String> {
    let extension = filename.rsplit('.').next().unwrap_or("");
    if filename.is_empty() || filename.len() > 200 || filename.contains(['/', '\\', ':']) || !["json", "csv", "ics"].contains(&extension) {
        return Err("Nom de fichier non autorisé.".into());
    }
    if content.len() > 32 * 1024 * 1024 { return Err("L’export dépasse 32 Mo.".into()); }
    Ok(())
}

#[tauri::command]
async fn save_export(app: tauri::AppHandle, filename: String, content: String) -> Result<bool, String> {
    validate_export(&filename, &content)?;
    tauri::async_runtime::spawn_blocking(move || {
        let extension = filename.rsplit('.').next().unwrap_or("json");
        let path = app.dialog().file().set_file_name(&filename).add_filter("Export", &[extension]).blocking_save_file();
        let Some(path) = path else { return Ok(false); };
        let path = path.into_path().map_err(|_| "Emplacement non pris en charge.".to_string())?;
        std::fs::write(path, content).map_err(|_| "Impossible d’enregistrer le fichier.".to_string())?;
        Ok(true)
    }).await.map_err(|_| "Enregistrement interrompu.".to_string())?
}

#[tauri::command]
fn close_window(window: tauri::WebviewWindow) -> Result<(), String> {
    window.destroy().map_err(|_| "Impossible de fermer la fenêtre.".into())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![open_external, save_export, close_window])
        .setup(|app| {
            let navigation_app = app.handle().clone();
            WebviewWindowBuilder::new(app, "main", WebviewUrl::App("pages/login.html".into()))
                .title("Ma To-Do List")
                .inner_size(1200.0, 820.0)
                .min_inner_size(760.0, 540.0)
                .use_https_scheme(true)
                .initialization_script(include_str!("../../desktop/bridge.js"))
                .on_navigation(move |url| {
                    let local = (url.scheme() == "tauri" && url.host_str() == Some("localhost")) ||
                        (url.scheme() == "https" && url.host_str() == Some("tauri.localhost"));
                    if !local {
                        if let Ok(url) = external_url(url.as_str()) { let _ = navigation_app.opener().open_url(url.as_str(), None::<&str>); }
                    }
                    local
                })
                .build()?;
            Ok(())
        })
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                if let Some(webview) = window.get_webview_window("main") {
                    api.prevent_close();
                    let _ = webview.eval("window.TodoDesktop ? window.TodoDesktop.requestClose() : window.__TAURI__.core.invoke('close_window')");
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("Impossible de démarrer Ma To-Do List");
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn external_links_reject_executable_schemes_and_credentials() {
        assert!(external_url("https://calendar.google.com/calendar/render?text=Test").is_ok());
        for value in ["file:///C:/Windows/system32/cmd.exe", "javascript:alert(1)", "http://example.com", "https://user:secret@example.com", "invalid"] {
            assert!(external_url(value).is_err(), "{value}");
        }
    }
    #[test]
    fn exports_reject_paths_and_executable_extensions() {
        for name in ["tache.ics", "todo-export.json", "tasks.csv"] { assert!(validate_export(name, "content").is_ok()); }
        for name in ["../tasks.json", "C:\\tasks.json", "run.exe", "tasks.html", ""] { assert!(validate_export(name, "content").is_err()); }
    }
}
