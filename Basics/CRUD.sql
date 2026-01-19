create database TableOperation;

use TableOperation;

create table CRUD(
Roll_no INT,
name VARCHAR(30) NOT NULL,
age INT,
basic_Salary INT DEFAULT 20000,
marks INT,
followers INT default 0
);

INSERT INTO CRUD VALUES
(105,"Raju",20,99504,63,20000),
(106,"Rajat",17,99504,63,278),
(107,"Ranju",17,99504,63,456),
(108,"Ramu",20,99504,63,789),
(109,"Ruhi",20,99504,63,10000);

#updating table row

SET SQL_SAFE_UPDATES = 0;

UPDATE CRUD 
SET age = 22
WHERE age = 20;


SELECT * FROM CRUD;

#deleting table row

DELETE FROM CRUD
where Roll_no = 108;

#alter changing in schema (designs (columns))

ALTER TABLE CRUD
ADD COLUMN city INT;  

ALTER TABLE CRUD
DROP COLUMN city;

ALTER TABLE CRUD
RENAME TO CRUDoperation;

SELECT * FROM CRUDoperation;

#rename  column name (also provide datatype and constraints even they are already declared)

ALTER TABLE CRUDoperation
CHANGE COLUMN Roll_no id INT PRIMARY KEY;

ALTER TABLE CRUDoperation
MODIFY marks FLOAT NOT NULL;





#truncate Delete all data from table

TRUNCATE TABLE CRUDoperation;




