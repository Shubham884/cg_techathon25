\connect auth_db

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
    country_code VARCHAR(5),
    profile JSONB
    created_at TIMESTAMP DEFAULT now()
)