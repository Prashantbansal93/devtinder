const express  = require('express');



const connectDB = require("./config/database");
const app = express ();
const User = require("./models/user");

app.post("/signup" , async (req , res) => {
    const user = new User ({
        firstName : "sachin", 
    emailId : "sachin@3432.com",
    password : "sachin@123",
    });

    try{
    await user.save();
    res.send("user added succesfully");
    } catch (err) {
        res.status(404).send("error" + err.message);
    }

});


 connectDB().then(() => {
     console.log("database is connected");
     app.listen(3000 , () => {
     console.log("it is succesfull");
 });


})

.catch(err => {
    console.error("database cannot be established");
});



