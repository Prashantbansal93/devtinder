const express  = require('express');

const {validate_signup} = require("./utils/validation");
const bcrypt = require("bcrypt");
const connectDB = require("./config/database");
const app = express ();
const User = require("./models/user");
const { error } = require('console');
const cookieparser = require("cookie-parser");

const jwt = require("jsonwebtoken");

 const{ userAuth} = require("./middlewear/auth");

app.use(express.json());

app.use(cookieparser());



app.post("/login" , async (req , res) => {
try{
     const {emailId , password} = req.body;
        const user = await User.findOne({emailId : emailId});
        if(!user){
            throw new Error("user is not present");
        }

        const ispassword = await bcrypt.compare(password , user.password);
        if(password){
// create a jwt token
// add the token to cookie and send the response back to the user

const token = await jwt.sign({_id: user._id} , "dev@tinder790");
console.log("token : " + token);

res.cookie ( "token" , token);

            res.send("login successfull");
        }
        else{
            throw new error("password is invalid");
        
        }
    }
    catch(err){
        res.status(300).send("ERROR" + err.message);

    }
});


app.get("/profile" , userAuth ,  async (req , res) => {

    try {


 const user = req.user;

 res.send(user);
    }
    catch(err){
        res.status(400).send("ERROR : " + err.message);
    }



});


app.post("/signup" , async (req , res) => {
 
  
   

    try{
          validate_signup(req);

          const { firstName , emailId , password} = req.body;

          
          const password_hash = await bcrypt.hash(password , 10);
          console.log(password_hash);

           const user = new User({firstName , emailId , password : password_hash , });
        await user.save();
        res.send("user addes succesfully");
    }
    catch(err){
        res.status(300).send("ERROR" + err.message);

    }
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

// app.delete("/user" , async (req , res) => {
//      const userId = req.body.userId;
// try{
//     const usersId = await User.findByIdAndDelete(userId);
//     res.send(usersId);
//     } catch (err) {
//         res.status(404).send("error" + err.message);
//     }
//     });

    app.patch("/user" , async (req ,res) => {
        const userId = req.body.userId;
        const data = req.body;
try{

            const allowed_data = [ "userId" , "skill" , "gender " , " photoUrl"];

const updateAllowed = Object.keys(data).every(k => allowed_data.includes(k)
);

if(!updateAllowed) {
    throw new Error("update not allowed");
}
if(data?.skill.length > 10){
    throw new Error("BHU BHU");

}


             await User.findByIdAndUpdate(userId ,data);
    res.send("user updated succesfully");
 

        }
         catch (err) {
        res.status(404).send("error" + err.message);
    }

    });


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



