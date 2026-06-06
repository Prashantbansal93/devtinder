const validator = require("validator");

const validate_signup = (req ) => {
    const { firstName , emailId , password} = req.body;
    
    if(!firstName){
        throw new Error("name is not valid");
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("email is not valid");
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("not strong password");
    }
};
module.exports = {
    validate_signup
};