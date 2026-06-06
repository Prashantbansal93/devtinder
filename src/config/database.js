const mongoose  = require("mongoose");

const connectDB = async () => {
await mongoose.connect(
    "mongodb+srv://prashantbansal5678_db_user:f6DXB3ezCh1T7OgZ@medi-occur.pkgyttr.mongodb.net/devtinder"
);
};
// this mongoose .connect return us a promise that why we have to wrap it up in  an async
// function with await\


module.exports = connectDB;