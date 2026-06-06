const mongoose = require("mongoose");
const validator = require("validator");


const userSchema = new mongoose.Schema({

    firstName: {
         type : String,
          required : true,
    } ,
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
    },

    about : {
        type : String,
        default : "ure our slave",
    },

    skill : {
        type : [String],
    }
});

module.exports = mongoose.model("User" , userSchema);
