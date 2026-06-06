const express  = require('express');



const connectDB = require("./config/database");
const app = express ();
const User = require("./models/user");
app.use(express.json());

app.post("/signup" , async (req , res) => {
});

//api call to get users from the database
app.get("/user" , async (req , res) => {
     const useremail = req.body.emailId;
    try{
    const users = await User.findOne({emailId : useremail});
    res.send(users);
    } catch (err) {
        res.status(404).send("error" + err.message);
    }
});

app.delete("/user" , async (req , res) => {
     const userId = req.body.userId;
try{
    const usersId = await User.findByIdAndDelete(userId);
    res.send(usersId);
    } catch (err) {
        res.status(404).send("error" + err.message);
    }
    });

    app.patch("/user" , async (req ,res) => {
        const userId = req.body.userId;
        const data = req.body;
        try{
             await User.findByIdAndUpdate(userId ,data);
    res.send("user updated succesfully");
 

        }
         catch (err) {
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



