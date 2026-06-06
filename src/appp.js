const express  = require('express');
const connectDB = require("./config/database");
const app = express ();
const { error } = require('console');
const cookieparser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const cors = require("cors");






app.use(express.json());
app.use(cookieparser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require('./routes/user');


app.use(cors({
    origin : "http://localhost:5174" , 
    credentials : true
}
));
app.use("/" , authRouter);
app.use("/" , profileRouter);
app.use("/" , requestRouter);
app.use("/" , userRouter);




// app.get("/user" , async (req , res) => {
//      const useremail = req.body.emailId;
//     try{
//     const users = await User.findOne({emailId : useremail});
//     res.send(users);
//     } catch (err) {
//         res.status(404).send("error" + err.message);
//     }
// });

// app.delete("/user" , async (req , res) => {
//      const userId = req.body.userId;
// try{
//     const usersId = await User.findByIdAndDelete(userId);
//     res.send(usersId);
//     } catch (err) {
//         res.status(404).send("error" + err.message);
//     }
//     });

    


    // data sanitization


 connectDB().then(() => {
     console.log("database is connected");
     app.listen(3000 , () => {
     console.log("it is succesfull");
 });


})

.catch(err => {
    console.error("database cannot be established");
});



