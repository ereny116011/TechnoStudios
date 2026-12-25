-- TechnoStudios / FireEye - v6: e-posta alarm kurallari + 7 gunluk grafik gecmisi
-- Çalıştırma: npx wrangler d1 execute fireeye_db --remote --file=./schema_v6.sql
--
-- alarm_rules: cihaz basina bir kural satiri. Esikler NULL ise o metrik icin
-- uyari gonderilmez. Ayni alarm en fazla cooldown_min dakikada bir e-postalanir.

CREATE TABLE IF NOT EXISTS device_alarm_rules (
    device_key TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL DEFAULT 0,
    enabled INTEGER NOT NULL DEFAULT 1,
    temp_max REAL,
    hum_max REAL,
    gas_max INTEGER,
    cooldown_min INTEGER NOT NULL DEFAULT 30,
    last_notified_at TEXT,
    last_alert_kind TEXT,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_alarm_rules_user ON device_alarm_rules(user_id);

-- 7 gunluk gecmis temizligi ve sorgulari icin zaman indeksi.
CREATE INDEX IF NOT EXISTS idx_history_time ON device_reading_history(created_at);
