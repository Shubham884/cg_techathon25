\connect onboarding_db

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    applicant_username TEXT NOT NULL,
    account_type VARCHAR(20) NOT NULL, -- Personal/SME
    country_code VARCHAR(5),
    data JSONB,
    current_step INT DEFAULT 1,
    status VARCHAR(20) DEFAULT 'IN_PROGRESS', -- IN_PROGRESS | SUBMITTED | APPROVED
    created_at TIMESTAMP DEFAULT now()
)