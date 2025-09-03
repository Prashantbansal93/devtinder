const express  = require('express');

const app = express ();

app.use("/better",(req,res) => {
    res.end("winner takes it all");
});

app.use("/call",(req,res) => {
    res.end("the loser has to fall");
});

app.use("/saul",(req,res) => {
    res.end("its simple and its plain ,  ");
});

app.listen(3000 , () => {
    console.log("it is succesfull");
});

// npm run dev ,  npm run start
// nodemon  =  servber mein changes ayenge toh woh pne aap commit hojayenge  ,  unko need nhi legagi waapuis band ya chaalu krne ki