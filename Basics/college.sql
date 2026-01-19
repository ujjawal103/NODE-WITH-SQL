create database constraints;
use constraints;

create table usesOfConstraints(
Roll_no INT,
name VARCHAR(30) NOT NULL,
age INT,
basic_Salary INT DEFAULT 20000,
email VARCHAR(50) UNIQUE,
CONSTRAINT checkOnAge CHECK(age >= 18));

SHOW tables;
SELECT * FROM usesOfConstraints;

INSERT INTO usesOfConstraints VALUES(
102,"ujjawal",43,50000,"ujjawal@gmail.com"
);







create table usesOfPrimaryKey(
id INT NOT NULL,
name VARCHAR(30) NOT NULL,
age INT,
PRIMARY KEY(id),
PRIMARY KEY(id,age)
);

create table usesOfPrimaryKey2(
id INT PRIMARY KEY,
name VARCHAR(30) NOT NULL,
age INT,
followers INT DEFAULT 0,
following INT 
);

create table usesOfForeignKey(
post_id INT NOT NULL,
post_content VARCHAR(50) ,
user_id INT ,
FOREIGN KEY (user_id) REFERENCES usesOfPrimaryKey2(id)
);




INSERT INTO usesOfPrimaryKey2 
(id, name, age, followers, following)
VALUES
(101,"tarun",23,100,200),
(102,"arun",16,130,20),
(103,"varun",19,1300,0);

SELECT * FROM usesOfPrimaryKey2;

SELECT id,name,age FROM usesOfPrimaryKey2;

SELECT DISTINCT name FROM usesOfPrimaryKey2;


