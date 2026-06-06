const express  = require('express');

const app = express ();

// middlewear

const {AdminAuth} = require("./middlewear/auth");

app.use("/admin" , AdminAuth);

 app.get("/admin/GetData",(req,res) => {

  res.send("get");


 });

 app.get("/admin/deleteData",(req,res) => {
 
  res.send("delete");


 });

  app.use("/user",(req,res) => {
 
  res.send("user");


 });



app.listen(3000 , () => {
    console.log("it is succesfull");
});


