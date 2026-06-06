const express  = require('express');

const app = express ();

// error

  app.use("/",(err,req,res , next) => {

    if(err) {
        res.status(500).send("error");
    }

  });


 app.get("/admin/deleteData",(req,res) => {
    try{
 throw new Error("hjhfjhjdh");
  res.send("user data send");
    }
    catch(err){
        res.status(500).send("some error");
    }

 });

  app.use("/",(err,req,res , next) => {

    if(err) {
        res.status(500).send("error");
    }
 
  


 });





app.listen(3000 , () => {
    console.log("it is succesfull");
});


