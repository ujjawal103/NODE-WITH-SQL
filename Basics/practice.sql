CREATE DATABASE practice;

use practice; 

CREATE TABLE teacher(
id INT PRIMARY KEY,
name VARCHAR(40) NOT NULL,
subject VARCHAR(40),
salary FLOAT DEFAULT 25000);

INSERT INTO teacher
(id,name,subject,salary)
VALUES
(23,"ajay","math",50000),
(24,"ajju bhai","gujrati",30000),
(25,"ajay devgan","hindi",40000);

SELECT * FROM teacher;

SELECT name FROM teacher
WHERE salary>35000;

ALTER TABLE teacher
CHANGE COLUMN  salary ctc FLOAT DEFAULT 25000;

SET SQL_SAFE_UPDATES = 0;
UPDATE teacher
SET ctc = ctc+(ctc*25/100);

ALTER TABLE teacher
ADD COLUMN city VARCHAR(20) DEFAULT "Gurgaon";

ALTER TABLE teacher
DROP COLUMN subject;



















CREATE TABLE student(
roll_no INT PRIMARY KEY,
name VARCHAR(40) NOT NULL,
city VARCHAR(40),
marks FLOAT);


INSERT INTO student
(roll_no,name,city,marks)
VALUES
(23,"ajay","gkp",50),
(24,"ajju","gujrati",30),
(25,"ajay devgan","delhi",40);

INSERT INTO student
VALUES
(26,"mithun","gkp",70),
(27,"shivam","gkp",20),
(28,"luisa","delhi",80);

SELECT * FROM student;

SELECT name,marks FROM student
WHERE marks>33;

SELECT city FROM student
group by city;

SELECT DISTINCT city FROM student;

SELECT max(marks),city FROM student
group by city;

SELECT avg(marks) FROM student;

ALTER TABLE student
ADD COLUMN grade VARCHAR(2); 

UPDATE student 
SET grade = "O"
WHERE marks >= 80;

UPDATE student 
SET grade = "A"
WHERE  marks < 80 AND marks >=70;

UPDATE student 
SET grade = "B"
WHERE marks < 70 AND marks >= 60;

UPDATE student 
SET grade = "D"
WHERE marks < 60;
 

SELECT * FROM student;








