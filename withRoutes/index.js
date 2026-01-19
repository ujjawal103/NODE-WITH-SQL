const express = require('express')
const app = express()
const mysql = require('mysql2');
const { faker } = require('@faker-js/faker');
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended : true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

// create the connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: "9090",
  database: 'demo_App'
});



let PORT = "8080";



//API 1 - fetch & show total number of users in demo_App-> user(table)

app.get('/',(req, res)=> {
   let query = `SELECT count(*) FROM user`;
   try{
    connection.query(query,(err , result)=>{
        if(err) throw err;
        let totalUser = result[0]["count(*)"]
        res.render(`home.ejs`, {totalUser})      //never send a number in response otherwise it will taken as a status.
     });                                         // no need for connection.end() coz it automatically ended when route end
   }catch(err){
    console.log("error aa gya ji");
    res.send("error found")
   }
  });
  

//API 2 -   Show routs (details)
app.get("/users" , (req,res)=>{
    let query = `SELECT * FROM user`;
    try{
        connection.query(query,(err , users)=>{
            if(err) throw err;
            res.render("show.ejs",{ users });
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }
})  


//API-3 Edit Username

app.get("/user/:id/edit",(req,res) =>{
    let { id }= req.params;
    console.log(id);
    let query= `SELECT * FROM user WHERE id = '${id}'`; //make id a string
    try{
        connection.query(query,(err , result)=>{
            if(err) throw err;
            let user = result[0];
            res.render("edit.ejs",{ user });
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }

})




//UPDATE route

app.patch("/user/:id",(req,res)=>{
    let { id }= req.params;
    let {password : formPassword , username : newUsername} = req.body;
    let query= `SELECT * FROM user WHERE id = '${id}'`; 
    try{
        connection.query(query,(err , result)=>{
            if(err) throw err;
            let user = result[0];
            if (formPassword != user.password){
                res.send("Wrong Password Enter Again");
            }else{
                let query2 = `UPDATE user SET username = '${newUsername}' WHERE id='${id}'`;
                connection.query(query2,(err , result2) => {
                    if(err) throw err;
                    res.redirect("/users");
                })
            }
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }
})





//API - 4 DELETE
app.get("/user/:id/delete",(req,res) =>{
    let { id }= req.params;
    // console.log(id);
    let query= `SELECT * FROM user WHERE id = '${id}'`; //make id a string
    try{
        connection.query(query,(err , result)=>{
            if(err) throw err;
            let user = result[0];
            res.render("delete.ejs",{ user });
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }

})
//delete route
app.delete("/user/:id",(req,res)=>{
    let { id }= req.params;
    let {password : formPassword } = req.body;
    let query= `SELECT * FROM user WHERE id = '${id}'`; 
    try{
        connection.query(query,(err , result)=>{
            if(err) throw err;
            let user = result[0];
            if (formPassword != user.password){
                res.send("Wrong Password Enter Again");
            }else{
                let query2 = `DELETE FROM user WHERE id='${id}'`;
                connection.query(query2,(err , result2) => {
                    if(err) throw err;
                    res.redirect("/users");
                })
            }
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }
})





//New USER - API 
app.get("/login",(req,res)=>{
    res.render("new.ejs");
})
app.post("/login/details",(req,res)=>{
    let { id , username , email , password} = req.body;
    console.log(id);
    console.log(username);
    console.log(email);
    console.log(password);
    let query = `INSERT INTO user (id,username , email , password) VALUES ('${id}' , '${username}' , '${email}' , '${password}')`;
    try{
        connection.query(query,(err , newUser)=>{
            if(err) throw err;
            res.redirect("/users") 
         });                                       
       }catch(err){
        console.log("error aa gya ji");
        res.send("error found")
       }
})





app.listen(PORT,()=>{
    console.log("listening on port : 8080")
});



