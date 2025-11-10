-- TrueLens Database Initialization Script

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS truelens_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE truelens_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'expert', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_created_at (created_at)
);

-- Media analyses table
CREATE TABLE IF NOT EXISTS media_analyses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_hash VARCHAR(64) NOT NULL,
    file_size INT NOT NULL,
    media_type ENUM('image', 'video', 'audio') NOT NULL,
    confidence_score FLOAT NULL,
    verdict ENUM('real', 'possibly_ai', 'ai_generated') NULL,
    result_json JSON NULL,
    metadata_json JSON NULL,
    processing_time FLOAT NULL,
    is_processing BOOLEAN DEFAULT TRUE,
    is_completed BOOLEAN DEFAULT FALSE,
    error_message TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_file_hash (file_hash),
    INDEX idx_media_type (media_type),
    INDEX idx_verdict (verdict),
    INDEX idx_created_at (created_at),
    INDEX idx_is_completed (is_completed)
);

-- Reports table
CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    media_id INT NOT NULL,
    pdf_path VARCHAR(500) NOT NULL,
    hash_value VARCHAR(64) NOT NULL UNIQUE,
    qr_code_data TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (media_id) REFERENCES media_analyses(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_media_id (media_id),
    INDEX idx_hash_value (hash_value),
    INDEX idx_created_at (created_at)
);

-- News posts table
CREATE TABLE IF NOT EXISTS news_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    content TEXT NULL,
    source_url VARCHAR(500) NULL,
    image_url VARCHAR(500) NULL,
    category VARCHAR(50) NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_is_featured (is_featured),
    INDEX idx_created_at (created_at)
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    region VARCHAR(100) NULL,
    severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    is_active BOOLEAN DEFAULT TRUE,
    latitude FLOAT NULL,
    longitude FLOAT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_severity (severity),
    INDEX idx_is_active (is_active),
    INDEX idx_region (region),
    INDEX idx_created_at (created_at)
);

-- Community messages table
CREATE TABLE IF NOT EXISTS community_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    room VARCHAR(100) DEFAULT 'general',
    message TEXT NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_room (room),
    INDEX idx_created_at (created_at),
    INDEX idx_is_deleted (is_deleted)
);

-- System stats table
CREATE TABLE IF NOT EXISTS system_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    total_analyses INT DEFAULT 0,
    total_users INT DEFAULT 0,
    total_fake_detected INT DEFAULT 0,
    total_real_detected INT DEFAULT 0,
    avg_confidence_score FLOAT DEFAULT 0.0,
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_date (date),
    INDEX idx_date (date)
);

-- Insert sample data
INSERT IGNORE INTO users (name, email, password_hash, role) VALUES
('Admin User', 'admin@truelens.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6hsZhJqnBK', 'admin'),
('Demo User', 'user@truelens.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6hsZhJqnBK', 'user'),
('Expert User', 'expert@truelens.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6hsZhJqnBK', 'expert');

-- Insert sample news posts
INSERT IGNORE INTO news_posts (title, description, content, category, is_featured) VALUES
('How to Spot a Deepfake: A Complete Guide', 'Learn the telltale signs of AI-generated videos and images', 'Deepfakes are becoming increasingly sophisticated, but there are still ways to identify them...', 'detection', TRUE),
('AI Scams You Should Know About', 'Common AI-powered scams and how to protect yourself', 'AI technology is being misused for various scams...', 'scams', TRUE),
('Digital Safety Tips for the AI Era', 'Essential practices to stay safe in an AI-powered world', 'Protect yourself from AI-powered threats...', 'safety', FALSE);

-- Insert sample alerts
INSERT IGNORE INTO alerts (title, message, region, severity) VALUES
('New Deepfake Scam Detected', 'Voice cloning scams targeting elderly population reported in multiple regions', 'Global', 'high'),
('AI-Generated News Articles Spreading', 'Automated fake news generation detected on social media platforms', 'North America', 'medium'),
('Celebrity Deepfake Videos Circulating', 'High-quality deepfake videos of celebrities being used for cryptocurrency scams', 'Europe', 'high');

-- Create indexes for performance
CREATE INDEX idx_analyses_user_created ON media_analyses(user_id, created_at);
CREATE INDEX idx_analyses_verdict_confidence ON media_analyses(verdict, confidence_score);
CREATE INDEX idx_reports_user_created ON reports(user_id, created_at);

-- Create views for common queries
CREATE OR REPLACE VIEW user_analysis_stats AS
SELECT 
    u.id as user_id,
    u.name,
    u.email,
    COUNT(ma.id) as total_analyses,
    AVG(ma.confidence_score) as avg_confidence,
    COUNT(CASE WHEN ma.verdict = 'real' THEN 1 END) as real_count,
    COUNT(CASE WHEN ma.verdict = 'ai_generated' THEN 1 END) as fake_count,
    MAX(ma.created_at) as last_analysis
FROM users u
LEFT JOIN media_analyses ma ON u.id = ma.user_id
GROUP BY u.id, u.name, u.email;

CREATE OR REPLACE VIEW daily_stats AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_analyses,
    COUNT(CASE WHEN verdict = 'real' THEN 1 END) as real_count,
    COUNT(CASE WHEN verdict = 'ai_generated' THEN 1 END) as fake_count,
    AVG(confidence_score) as avg_confidence,
    AVG(processing_time) as avg_processing_time
FROM media_analyses 
WHERE is_completed = TRUE
GROUP BY DATE(created_at)
ORDER BY date DESC;
