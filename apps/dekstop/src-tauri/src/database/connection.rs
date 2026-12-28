use std::{path::Path, sync::Mutex};

use rusqlite::Connection;

use crate::errors::AppResult;

pub struct Database(pub Mutex<Connection>);

impl Database {
    pub fn open(path: &Path) -> AppResult<Self> {
        let mut conn = Connection::open(path)?;
        conn.pragma_update(None, "journal_mode", "WAL")?;
        super::migrations::run(&mut conn)?;
        Ok(Self(Mutex::new(conn)))
    }
}