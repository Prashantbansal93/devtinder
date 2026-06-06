const express  = require('express');

const app = express ();

// middlewear

app.use("/user",(req,res,next) => {
 console.log("middlewear");
 next();
res.send("middlewear");
   });


   app.get("/user",(req,res) => {
       console.log("resp1");
 res.send("route 1");
   });


   app.get("/user",(req,res) => {
 console.log("resp2");
 res.send("route 2");
   });


app.listen(3000 , () => {
    console.log("it is succesfull");
});


