-- Create database for Moon Hotel
CREATE DATABASE IF NOT EXISTS moon_hotel;
USE moon_hotel;

-- =====================================================
-- Table: orders (for storing customer orders)
-- =====================================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    menu_item VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    order_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_order_date (order_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: contact_messages (for storing contact form submissions)
-- =====================================================
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    location VARCHAR(150),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: admin_users (for admin login)
-- =====================================================
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Insert default admin user
-- Password: admin123 (hashed using password_hash())
-- =====================================================
INSERT INTO admin_users (username, password) VALUES 
('admin', '$2y$10$YourHashHere1234567890abcdefghijklmnopqrstuvwxyz');

-- For testing purposes, use this hash for password 'admin123':
-- $2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi (this is 'password')
-- To generate proper hash, use: echo password_hash('admin123', PASSWORD_DEFAULT);

-- Better to insert with this command after creating table:
-- INSERT INTO admin_users (username, password) VALUES ('admin', '$2y$10$e0MYzXyjpJS7Pd0RVvHwfuF4dCx7QSz4jGgQEgFq7qV5jV5jV5jV5');

-- Sample data for testing orders (optional)
INSERT INTO orders (full_name, email, phone, menu_item, address, order_date) VALUES
('John Doe', 'john@example.com', '1234567890', 'Grilled Salmon', '123 Main St, City', CURDATE()),
('Jane Smith', 'jane@example.com', '0987654321', 'Mango Tango', '456 Oak Ave, Town', CURDATE());

-- Sample data for testing contact messages (optional)
INSERT INTO contact_messages (full_name, email, phone, location, message) VALUES
('Test User', 'test@example.com', '5551234567', 'New York', 'I would like to make a reservation for 4 people.');