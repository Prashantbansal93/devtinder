   const express = require("express");
const { userAuth } = require("../middlewear/auth");
   const userRouter = express.Router();

   const ConnectionRequest = require("../models/connectionRequest");
   const User = require("../models/user");

const USER_SAFE_DATA =  " firstName LastName photoUrl age gender about skills";
   userRouter.get("/user/requests/received" , userAuth , async(req,res) => {
    try{

        // get all pending requests
    const loggedInUser = req.user;
    const connectionRequests = await ConnectionRequest.find({
         toUserId : loggedInUser._id,
         status : "interested",
        
    }).populate(
        "fromUserId" , 
        "firstName LastName photoUrl age gender about skills"
    );

    res.json({
        message : "data fetched succesfull",
        data : connectionRequests,
    });
    
    }
    catch(err){
        res.status(404).send("ERROR" + err.message);

    }
   });

   userRouter.get("/user/connections" , userAuth , async(req , res) => {
try{
    const loggedInUser = req.user;

    const connectionRequests = await ConnectionRequest.find({


    $or : [
    {toUserId : loggedInUser._id , status : "accepted"},
    {fromUserId: loggedInUser._id , status : "accepted"},

    ],
         }).populate("fromUserId" , "firstName LastName photoUrl age gender about skills")
            .populate("toUserId" ,"firstName LastName photoUrl age gender about skills" );

            console.log(connectionRequests);


            const data = connectionRequests.map((row) => {
                if(row.fromUserId._id.toString() === loggedInUser._id.toString()) {
                    return row.toUserId;
                }
                return row.fromUserId;
            });
        res.json({data : data});

   } catch(err){
    res.status(400).send({ message : err.message});
   }
});


userRouter.get("/feed" , userAuth , async(req,res) => {
    try{
        // user should see all the user cards except
        //1. hisown card
        //2.his connections
        //3. ignored people
        //4.already sent the connection request

    const loggedInUser = req.user;

    const page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
limit = limit > 50 ? 50 : limit;

const skip = (page-1)*limit;


    const connectionRequests = await ConnectionRequest.find({
        $or : [{ fromUserId : loggedInUser._id} , { toUserId : loggedInUser._id}],
 }).select("fromUserId toUserId") ;
         

 const hiddenUsersFromFeed = new Set();

 connectionRequests.forEach((req) => {
    hiddenUsersFromFeed.add(req.fromUserId);
    hiddenUsersFromFeed.add(req.toUserId);
 });

 const users = await User.find({
    $and : [
        { _id : { $nin : Array.from(hiddenUsersFromFeed)}},
        { _id :{$ne : loggedInUser._id} } , 
    ],

 })
 .select(USER_SAFE_DATA)
 .skip(skip)
 .limit(limit);


 console.log(hiddenUsersFromFeed);


 res.send(users);

        
   
    
   
}catch(err){
        res.status(400).send("ERROR" + err.message);

    }
   });

   module.exports = userRouter;