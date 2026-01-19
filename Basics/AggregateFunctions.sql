create database AggregateFunction;
use AggregateFunction;

drop table if exists usesOfAggregateFunction;
create table usesOfAggregateFunction(
Roll_no INT,
name VARCHAR(30) NOT NULL,
age INT,
basic_Salary INT DEFAULT 20000,
marks INT
);


INSERT INTO usesOfAggregateFunction VALUES
(105,"Raju",20,99504,63),
(106,"Rajat",17,99504,63),
(107,"Ranju",17,99504,63),
(108,"Ramu",20,99504,63),
(109,"Ruhi",20,99504,63);

SELECT max(marks)
FROM usesOfAggregateFunction;

SELECT min(marks)
FROM usesOfAggregateFunction;

SELECT avg(age)
FROM usesOfAggregateFunction;

SELECT count(marks)
FROM usesOfAggregateFunction;

SELECT count(marks)
FROM usesOfAggregateFunction
WHERE basic_salary = 99000;


SELECT sum(age)
FROM usesOfAggregateFunction;

SELECT age,count(Roll_no),max(basic_salary) 
FROM usesOfAggregateFunction
GROUP BY age

SELECT age,max(basic_salary) 
FROM usesOfAggregateFunction
GROUP BY age
HAVING max(basic_salary) > 90000;

SELECT age,max(basic_salary) 
FROM usesOfAggregateFunction
GROUP BY age
HAVING max(basic_salary) > 90000
ORDER BY age DESC;










