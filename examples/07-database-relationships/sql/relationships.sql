-- Relationships in plain SQL. Some statements fail on purpose.
-- Everything lives in its own schema, away from the Prisma tables.
DROP SCHEMA IF EXISTS sql_demo CASCADE;
CREATE SCHEMA sql_demo;
SET search_path TO sql_demo;

CREATE TABLE students (id INT PRIMARY KEY, name TEXT NOT NULL);

-- A foreign key alone allows many profiles for one student (one-to-many).
CREATE TABLE profiles (
  id INT PRIMARY KEY,
  student_id INT NOT NULL REFERENCES students (id),
  phone TEXT NOT NULL
);

INSERT INTO students VALUES (1, 'Dara');
INSERT INTO profiles VALUES (1, 1, '012 000 001');
INSERT INTO profiles VALUES (2, 1, '012 000 002'); -- accepted!

-- UNIQUE turns it into one-to-one.
DELETE FROM profiles WHERE id = 2;
ALTER TABLE profiles ADD UNIQUE (student_id);
INSERT INTO profiles VALUES (2, 1, '012 000 002'); -- fails

INSERT INTO profiles VALUES (3, 99, '012 000 003'); -- fails: no student 99

-- Many-to-many needs a table in the middle.
CREATE TABLE courses (id INT PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrollments (
  student_id INT NOT NULL REFERENCES students (id),
  course_id INT NOT NULL REFERENCES courses (id),
  PRIMARY KEY (student_id, course_id)
);

INSERT INTO courses VALUES (1, 'Databases');
INSERT INTO enrollments VALUES (1, 1);
INSERT INTO enrollments VALUES (1, 1); -- fails: already enrolled

DELETE FROM students WHERE id = 1; -- fails: profile and enrollment still use it
