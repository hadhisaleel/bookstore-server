const mongoose = require("mongoose")
// get connection stroing forom env file

const connectionString = process.env.ATLASDBCONNECTION

mongoose.connect(connectionString).then(res=>{
    console.log("mongoDb connection successfully")
}
).catch(err=>{
    console.log("data base connection failled");
    console.log(err);
    
})