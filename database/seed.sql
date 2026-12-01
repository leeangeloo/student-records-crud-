-- Sample data for testing
-- Adjust the table and columns to match your project's schema.

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email, role) VALUES
('Juan Dela Cruz', 'juan.delacruz@example.com', 'admin'),
('Maria Santos', 'maria.santos@example.com', 'user'),
('Jose Reyes', 'jose.reyes@example.com', 'user'),
('Ana Garcia', 'ana.garcia@example.com', 'editor'),
('Pedro Ramos', 'pedro.ramos@example.com', 'user');
