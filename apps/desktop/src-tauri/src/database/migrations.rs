use rusqlite::Connection;

use crate::errors::AppResult;

// Migrasi baru ditambahkan di AKHIR daftar. Yang lama jangan diubah.
const MIGRATIONS: &[&str] = &["
    CREATE TABLE metrics (
        timestamp    INTEGER NOT NULL,
        cpu_percent  REAL    NOT NULL,
        memory_used  INTEGER NOT NULL,
        memory_total INTEGER NOT NULL
    );
    CREATE INDEX idx_metrics_timestamp ON metrics (timestamp);
"];

pub fn run(conn: &mut Connection) -> AppResult<()> {
    let current: i64 = conn.query_row("PRAGMA user_version", [], |r| r.get(0))?;

    for (index, sql) in MIGRATIONS.iter().enumerate().skip(current as usize) {
        let tx = conn.transaction()?;
        tx.execute_batch(sql)?;
        tx.pragma_update(None, "user_version", (index + 1) as i64)?;
        tx.commit()?;
    }
    Ok(())
}