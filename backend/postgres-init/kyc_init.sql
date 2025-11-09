\connect onboarding_db

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    applicantion_id INT,
    account_type VARCHAR(5),
    id_type VARCHAR(50),
    id_value TEXT,
    validation_result JSONB,
    created_at TIMESTAMP DEFAULT now()
)