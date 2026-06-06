export const AdminAuth = (req,res,next) => {
 const token  = "xyz";
const isAdminAuthorized = token === "xz";
if(!isAdminAuthorized){
   res.status(401).send("unauthorized access");
 
}

else{
  next();
}
 };