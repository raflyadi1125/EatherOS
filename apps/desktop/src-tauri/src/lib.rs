mod app;
mod database;
mod errors;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(app::setup::init)
        .run(tauri::generate_context!())
        .expect("error while building tauri application");
}