-- FB Reporting Database Schema

-- Create Database
CREATE DATABASE IF NOT EXISTS fb_reporting;
USE fb_reporting;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'supervisor', 'agent') DEFAULT 'agent',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reports Table
CREATE TABLE IF NOT EXISTS reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    report_date DATE NOT NULL,
    agent_name VARCHAR(100) NOT NULL,
    total_items INT NOT NULL,
    status ENUM('In Progress', 'Completed', 'Pending Review', 'Approved') DEFAULT 'In Progress',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_report_date (report_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Report Items Table (for detailed tracking)
CREATE TABLE IF NOT EXISTS report_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    report_id INT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    item_description TEXT,
    item_status ENUM('Pending', 'Completed', 'Failed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE,
    INDEX idx_report_id (report_id),
    INDEX idx_item_status (item_status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Audit Log Table
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50),
    target_id INT,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Demo Data
INSERT INTO users (name, email, password_hash, role) VALUES
('FB Supervisor', 'supervisor@example.com', '$2a$10$demohashedpassword123', 'supervisor'),
('Admin User', 'admin@example.com', '$2a$10$demohashedpassword123', 'admin'),
('Agent 1', 'agent1@example.com', '$2a$10$demohashedpassword123', 'agent');

INSERT INTO reports (user_id, report_date, agent_name, total_items, status, notes) VALUES
(1, '2024-05-20', 'Agent 1', 15, 'Completed', 'All tasks completed'),
(1, '2024-05-21', 'Agent 2', 8, 'In Progress', 'Pending review'),
(1, '2024-05-22', 'Agent 3', 12, 'Completed', 'All approved');

-- Create View for Report Statistics
CREATE VIEW IF NOT EXISTS report_statistics AS
SELECT 
    DATE(r.report_date) as report_date,
    r.agent_name,
    r.status,
    COUNT(*) as total_reports,
    SUM(r.total_items) as total_items,
    AVG(r.total_items) as avg_items
FROM reports r
GROUP BY DATE(r.report_date), r.agent_name, r.status;