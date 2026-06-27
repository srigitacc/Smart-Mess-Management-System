CREATE DATABASE mess_db;
USE mess_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    role ENUM('student', 'admin') NOT NULL
);

CREATE TABLE attendance (
    attendance_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    breakfast BOOLEAN DEFAULT FALSE,
    lunch BOOLEAN DEFAULT FALSE,
    dinner BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (student_id) REFERENCES users(id)
);

CREATE TABLE payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_status ENUM('paid', 'pending') DEFAULT 'pending',
    receipt_number VARCHAR(50),
    FOREIGN KEY (student_id) REFERENCES users(id)
);

CREATE TABLE dues (
    due_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    due_amount DECIMAL(10,2) NOT NULL,
    due_month VARCHAR(20),
    due_status ENUM('paid', 'unpaid') DEFAULT 'unpaid',
    FOREIGN KEY (student_id) REFERENCES users(id)
);


INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@gmail.com', '123', 'admin'),

('Rahul Sharma', 'rahul@gmail.com', '123', 'student'),
('Priya Singh', 'priya@gmail.com', '123', 'student'),
('Amit Kumar', 'amit@gmail.com', '123', 'student'),
('Sneha Reddy', 'sneha@gmail.com', '123', 'student'),
('Arjun Mehta', 'arjun@gmail.com', '123', 'student');

INSERT INTO payments (student_id, amount, payment_date, payment_status, receipt_number) VALUES
(2, 3000, '2026-04-01', 'paid', 'RCPT001'),
(3, 3000, '2026-04-02', 'paid', 'RCPT002'),
(4, 3000, '2026-04-03', 'pending', 'RCPT003'),
(5, 3000, '2026-04-04', 'paid', 'RCPT004'),
(6, 3000, '2026-04-05', 'pending', 'RCPT005');

INSERT INTO dues (student_id, due_amount, due_month, due_status) VALUES
(4, 3000, 'April', 'unpaid'),
(6, 3000, 'April', 'unpaid'),
(3, 3000, 'April', 'paid');

INSERT INTO attendance (student_id, attendance_date, breakfast, lunch, dinner) VALUES
(2, '2026-04-10', 1,1,1),
(3, '2026-04-10', 1,0,1),
(4, '2026-04-10', 1,1,0),
(5, '2026-04-10', 0,1,1),
(6, '2026-04-10', 1,1,1),

(2, '2026-04-11', 1,1,0),
(3, '2026-04-11', 1,1,1),
(4, '2026-04-11', 0,1,1),
(5, '2026-04-11', 1,0,1),
(6, '2026-04-11', 1,1,1);

DELETE FROM dues WHERE due_id > 0;
SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE payments;
TRUNCATE TABLE attendance;
TRUNCATE TABLE dues;
TRUNCATE TABLE users;

SET FOREIGN_KEY_CHECKS = 1;

CREATE USER 'mess_user'@'localhost' IDENTIFIED BY '2006';
GRANT ALL PRIVILEGES ON mess_db.* TO 'mess_user'@'localhost';
FLUSH PRIVILEGES;
SELECT * FROM users;
SELECT * FROM payments;
ALTER TABLE users ADD COLUMN profilePic LONGTEXT;
ALTER TABLE payments ADD COLUMN email VARCHAR(255);
ALTER TABLE payments DROP COLUMN email;