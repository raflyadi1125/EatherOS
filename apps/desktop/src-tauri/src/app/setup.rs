use tauri::Manager;

use crate::database::connection::Database;

pub fn init(app: &mut tauri::App) -> Result<(), Box<dyn std::error::Error>> {
    if cfg!(debug_assertions) {
        app.handle().plugin(
            tauri_plugin_log::Builder::default()
                .level(log::LevelFilter::Info)
                .build(),
        )?;
    }

    let dir = app.path().app_data_dir()?;
    std::fs::create_dir_all(&dir)?;
    app.manage(Database::open(&dir.join("aetheros.db"))?);
    log::info!("database siap di {}", dir.display());
    Ok(())
}