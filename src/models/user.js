const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");


const userSchema = new mongoose.Schema({

    firstName: {
         type : String,
          required : true,
          index : true,
    } ,

    LastName: {
        type : String,
        required : true,
        index : true,
    },

    emailId : {
        type : String,
        required : true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("invalid email adress" + value);
            }
        },
    } ,
    password : {
        type: String,
        required : true,
    } , 
    age : {
        type : Number,
    } , 
    gender : {
        type : String,
    },

    photoUrl : {
        type : String,
        default : "/avatar.jpg"
    },

    about : {
        type : String,
        default : "ure our slave",
    },

    skills : {
        type : [String],
    }
});


userSchema.methods.getJWT = async function(){
    const user = this;

    const token = await jwt.sign({ _id: user._id} , "dev@tinder790" , {
        expiresIn: "7d" , 
    });
    return token;
};


userSchema.methods.validatePassword = async function(passwordInputByUser){

    const user = this;
    const passwordHash = user.password;

    const ispasswordValid = await bcrypt.compare(
        passwordInputByUser,
        passwordHash
    );
    return ispasswordValid;

};
module.exports = mongoose.model("User" , userSchema);
