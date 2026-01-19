create database clause;

use clause;

drop table if exists usesOfWhereClause;
create table usesOfWhereClause(
Roll_no INT,
name VARCHAR(30) NOT NULL,
age INT,
basic_Salary INT DEFAULT 20000,
email VARCHAR(50) UNIQUE)
;


INSERT INTO usesOfWhereClause VALUES(

103,"vikas",33,89000,"ujjawaljaiss@gmail.com"
);

select * from usesOfWhereClause Where age>31;
select name,age from usesOfWhereClause Where age>31;

select * from usesOfWhereClause
Where age>31 AND age<40;
 
select * from usesOfWhereClause
Where age>30 OR age<50;
 
select * from usesOfWhereClause
Where age BETWEEN 30 AND 40;
 
select name,email from usesOfWhereClause
Where email IN ("ujjawal@gmail.com" , "ujjawaljais@gmail.com" , "tahiyung@gmail.com");


select name,email from usesOfWhereClause
Where email NOT IN ("ujjawal@gmail.com" , "ujjawaljais@gmail.com" , "tahiyung@gmail.com");

select * from usesOfWhereClause
Where age BETWEEN 20 AND 50 LIMIT 2;

select * from usesOfWhereClause
LIMIT 2;

select * from usesOfWhereClause
ORDER BY age ASC;
select * from usesOfWhereClause
ORDER BY age ;

select * from usesOfWhereClause
ORDER BY basic_salary DESC;





