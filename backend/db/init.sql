CREATE TABLE IF NOT EXISTS auth_tests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT NOT NULL,
    password TEXT,
    method TEXT NOT NULL, -- 'PEAP_MSCHAPV2' or 'TTLS_PAP'
    success INTEGER NOT NULL, -- 1 for success, 0 for failure
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    client_ip TEXT,
    user_agent TEXT
);

CREATE INDEX IF NOT EXISTS idx_timestamp ON auth_tests(timestamp);
CREATE INDEX IF NOT EXISTS idx_method ON auth_tests(method);
CREATE INDEX IF NOT EXISTS idx_success ON auth_tests(success);
