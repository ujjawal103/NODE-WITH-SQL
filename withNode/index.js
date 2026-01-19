const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

// create the connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'demo_App',
    password:'9090' 
  });

let showTables = "SHOW TABLES";
try{
    connection.query(showTables,(err,result) =>{
        if(err) throw err;
        console.log(result);
    });  
}catch (err){
    console.log(err);
}

try{
  connection.query(`CREATE TABLE IF NOT EXISTS user(
  id VARCHAR(50) PRIMARY KEY,
  username VARCHAR(50) UNIQUE,
  email VARCHAR(50) UNIQUE NOT null,
  password VARCHAR(50) NOT NULL
  )`,(err,result) =>{
      if(err) throw err;
      console.log(result);
  });  
}catch (err){
  console.log(err);
}








try{
  connection.query(showTables,(err,result) =>{
      if(err) throw err;
      console.log(result);
      console.log(result.length);
      console.log(result[1]);
      console.log(result[0]);            //result is actually a array of objects
  });  
}catch (err){
  console.log(err);
}






//insert using placeholders


//single row insertion
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------
// let insertSingleRowQuery = `INSERT INTO user(id , username , email , password) VALUES (? , ? , ? , ?)`;       //? -----> means currently values are not defined (placeholders)  // ?,?,?,? means we will pass 4 values in a row.
// let user = ["107" , "vanshika" , "vanshika@gmail.com" , "vanshika@123"];

// try{
//   connection.query(insertSingleRowQuery,user ,(err,result) =>{ //if it is a 1-d array the simply pass user not [users].
//       if(err) throw err;
//       console.log(result);
//   });  
// }catch (err){
//   console.log(err);
// }
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------




//multiple row insertion
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------
// let insertQuery = `INSERT INTO user(id , username , email , password) VALUES ?`;       //? -----> means currently values are not defined (placeholders)
// let users = [
//   ["101" , "ujjawal_jaiswal" , "ujjawal@gmail.com" , "ujjawal@123"],
//   ["102" , "vikas_tiwari" , "vikas@gmail.com" , "vikas@123"],
//   ["103" , "dheeraj_singh" , "dheeraj@gmail.com" , "dheeraj@123"],
//   ["104" , "satyam_raj" , "satyam@gmail.com" , "satyam@123"]                     // now this values get replaced by placeholders  (if we want to insert a single row then simply use 1-d array)
// ];

// try{
//   connection.query(insertQuery,[users] ,(err,result) =>{ //[users] array also send with query in array form.  but if it is a 1-d array the simply pass user not [users].
//       if(err) throw err;
//       console.log(result);
//   });  
// }catch (err){
//   console.log(err);
// }
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------









//method2 for insert without placeholder
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------

// let newInsertQuery = `INSERT INTO user(id , username , email , password) VALUES  ("105" , "ujjawal" , "ujjawaljaiss@gmail.com" , "ujjawaljaiss@123"),
//   ("106" , "vikas" , "vikastiwari@gmail.com" , "vikastiwari@123")`;
//   try{
//     connection.query(newInsertQuery,(err,result) =>{ 
//         if(err) throw err;
//         console.log(result);
//     });  
//   }catch (err){
//     console.log(err);
//   }

//---------------------------------------------------------------------------------------------------------------------------------------------------------------------










try{
  connection.query("SELECT * FROM user",(err,result) =>{
      if(err) throw err;
      console.log(result);
  });  
}catch (err){
  console.log(err);
}









let getRandomUser = () => {
  return [
      faker.string.uuid(),                 // returning a array instead of object to insert it into table directly. 
      faker.internet.username(),           // before version 9.1.0, use userName()
      faker.internet.email(),
      faker.internet.password()
  ];
}

// console.log(getRandomUser());



//Inserting in a bulk amount using faker data.

// let insertQuery2 = `INSERT INTO user(id , username , email , password) VALUES ?`;
// let allUsers = [];
// for(let i=0 ; i<100; i++){
//   allUsers.push(getRandomUser());
// }

// try{
//   connection.query(insertQuery2,[allUsers] ,(err,result) =>{ //[allUsers] array also send with query in array form.  but if it is a 1-d array the simply pass user not [users].
//       if(err) throw err;
//       console.log(result);
//   });  
// }catch (err){
//   console.log(err);
// }









connection.end();    // to end at last automatically when work done (necessary)

//mySQL2 package we will use to link node with mySQL.

