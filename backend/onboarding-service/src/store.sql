CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    applicant_username TEXT NOT NULL,
    account_type VARCHAR(20) NOT NULL,
    country_code VARCHAR(5) NOT NULL,
    data JSONB,
    current_step INT DEFAULT 1,
    status VARCHAR(20) DEFAULT 'IN_PROGRESS',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
