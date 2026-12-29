use serde::Serialize;

use super::AppError;

/// Bentuk error yang diterima frontend.
#[derive(Serialize)]
pub struct ErrorResponse {
    pub code: &'static str,
    pub message: String,
}

impl From<&AppError> for ErrorResponse {
    fn from(error: &AppError) -> Self {
        let code = match error {
            AppError::Database(_) => "DATABASE",
            AppError::NotFound(_) => "NOT_FOUND",
            AppError::Forbidden(_) => "FORBIDDEN",
            AppError::Operation(_) => "OPERATION",
        };
        Self { code, message: error.to_string() }
    }
}