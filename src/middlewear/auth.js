// export const AdminAuth = (req,res,next) => {
//  const token  = "xyz";
// const isAdminAuthorized = token === "xz";
// if(!isAdminAuthorized){
//    res.status(401).send("unauthorized access");
 
// }

// else{
//   next();
// }
//  };

const jwt = require("jsonwebtoken");
const User = require("../models/user");


const userAuth = async(req,res,next) => {

  try{
    const{token} = req.cookies;
    if(!token){
      return res.status(401).send("please login !");
    }

  const decodedobj  = await jwt.verify(token , "dev@tinder790");

  const {_id} = decodedobj;

  const user  = await User.findById(_id);

  if(!user){
    throw new Error("user not found ");
  }
   req.user = user;
  next();
  }
catch(err){
  res.status(404).send("ERROR" + err.message);
}

};

module.exports = {
  userAuth,
};