
CREATE DATABASE IF NOT EXISTS edu_course;


USE edu_course;


CREATE TABLE IF NOT EXISTS course (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instructor VARCHAR(100),
    instructor_avatar VARCHAR(255),
    course_image VARCHAR(255),
    price DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO course (title, description, instructor, instructor_avatar, course_image, price)
VALUES
('Belajar Node.js', 'Course dasar Node.js untuk pemula', 'Aditya Rizky', 'https://link-avatar.com/aditya.jpg', 'https://link-course.com/nodejs.jpg', 150000),
('Belajar Express.js', 'Pelajari Express.js dari nol', 'Aditya Rizky', 'https://link-avatar.com/aditya.jpg', 'https://link-course.com/express.jpg', 200000),
('Belajar MySQL', 'Database MySQL untuk backend', 'Aditya Rizky', 'https://link-avatar.com/aditya.jpg', 'https://link-course.com/mysql.jpg', 175000);
