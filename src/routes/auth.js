const expresss = require('express');
const authRouter = expresss.Router();


const {validate_signup} = require("../utils/validation");
const bcrypt = require("bcrypt");
const User = require("../models/user");




authRouter.post("/login" , async (req , res) => {
try{
     const {emailId , password} = req.body;
        const user = await User.findOne({emailId : emailId});
        if(!user){
            throw new Error("user is not present");
        }

        const ispasswordValid= await user.validatePassword(password);
        if(ispasswordValid){
// create a jwt token
// add the token to cookie and send the response back to the user

const token = await user.getJWT();
console.log("token : " + token); 

res.cookie ( "token" , token , {
    expires: new Date(Date.now() + 8 * 3600000),
});

            res.send(user);
        }
        else{
            throw new Error("password is invalid");
        
        }
    }
    catch(err){
        res.status(300).send("ERROR" + err.message);

    }
});

authRouter.post("/signup" , async (req , res) => {
 
  
   

    try{
          validate_signup(req);

          const { firstName , LastName , emailId , password} = req.body;

          
          const password_hash = await bcrypt.hash(password , 10);
          console.log(password_hash);

           const user = new User({firstName , LastName , emailId , password : password_hash , });
        const savedUser = await user.save();
    const token = await savedUser.getJWT();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });

    res.json({ message: "User Added successfully!", data: savedUser });
    }
    catch(err){
        res.status(300).send("ERROR" + err.message);

    }
});

authRouter.post("/logout" , async (req,res) =>{
res.cookie("token" , null ,  {
    expires : new Date(Date.now()),
}) ; 
res.send("logout succesfull");
});



module.exports = authRouter;