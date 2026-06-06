const express  = require('express');

const app = express ();

// app.use("/better",(req,res) => {
//     res.end("winner takes it all");
// });

// app.use("/call",(req,res) => {
//     res.end("the loser has to fall");
// });

// app.use("/saul",(req,res) => {
//     res.end("its simple and its plain , my complain ");
// });



// app.use("/saul2",(req,res) => {
//     res.end("its simple and its plain , no cpmaplin "); //  in this after typing saul 2 also ,  it wll not give no complain ,  it will give myy cpmplain
//     // cause order of writing code matters a lot
// });

// app.use("/saul1",(req,res) => {
//     res.end("its simple and its plain , yes complain  ");
// });

// app.get("/better",(req,res) => {
//    res.end("winner takes it all");
// });

// app.post("/better",(req,res) => {
//    res.end("winner takes it all");
// });

// app.delete("/better",(req,res) => {
//    res.end("winner takes it all");
// });


// to show that it will prefer request 1 - 

// app.use("/user",
//    (req,res) => {
//       console.log("router1 ");
//       res.send("router 1 sent");
//    } ,
//    (req,res) => {
//       console.log("router2 ");
//       res.send("router 2 sent");
//    }
// );


// to show how to acces req 2 - 

// app.use("/route" , rh1 ,rh2,rh3,rh4,rh5);

app.use("/user",
   (req,res,next) => {
      console.log("router1 ");
      // res.send("router 1 sent");
      next();
        // res.send("router 1 sent");
   } ,
   (req,res) => {
      console.log("router2 ");
      res.send("router 2 sent");
   }
);
// by this we can access first router only and will also get an error
// if i delete first request then next will 2nd without any error , if i put first function call or reposne
//after next(); -  it will call the 2nd function bbut will show the error


app.listen(3000 , () => {
    console.log("it is succesfull");
});


// npm run dev ,  npm run start
// nodemon  =  servber mein changes ayenge toh woh pne aap commit hojayenge  ,  unko need nhi legagi waapuis band ya chaalu krne ki