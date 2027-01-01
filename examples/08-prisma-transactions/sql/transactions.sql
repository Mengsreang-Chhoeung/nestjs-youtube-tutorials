-- One seat and one enrollment must change together. One statement fails on purpose.
DROP SCHEMA IF EXISTS sql_demo CASCADE;
CREATE SCHEMA sql_demo;
SET search_path TO sql_demo;

CREATE TABLE courses (id INT PRIMARY KEY, seats_left INT NOT NULL);
CREATE TABLE enrollments (
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  PRIMARY KEY (student_id, course_id)
);
INSERT INTO courses VALUES (1, 10);
INSERT INTO enrollments VALUES (1, 1); -- Dara is already enrolled
UPDATE courses SET seats_left = 9 WHERE id = 1;

-- Without a transaction: Dara enrolls again.
UPDATE courses SET seats_left = seats_left - 1 WHERE id = 1;
INSERT INTO enrollments VALUES (1, 1); -- fails
SELECT seats_left FROM courses; -- 8: a seat is lost

-- With a transaction: the same two steps.
UPDATE courses SET seats_left = 9 WHERE id = 1;
BEGIN;
UPDATE courses SET seats_left = seats_left - 1 WHERE id = 1;
INSERT INTO enrollments VALUES (1, 1); -- fails
COMMIT; -- PostgreSQL answers ROLLBACK
SELECT seats_left FROM courses; -- still 9
