use serde::{Serialize, Serializer};

use super::error_response::ErrorResponse;

#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("kesalahan database: {0}")]
    Database(#[from] rusqlite::Error),
    #[error("data tidak ditemukan: {0}")]
    NotFound(String),
    #[error("aksi tidak diizinkan: {0}")]
    Forbidden(String),
    #[error("operasi gagal: {0}")]
    Operation(String),
}

pub type AppResult<T> = Result<T, AppError>;

// Tauri butuh Serialize agar error bisa dikirim ke frontend.
impl Serialize for AppError {
    fn serialize<S: Serializer>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        ErrorResponse::from(self).serialize(serializer)
    }
}