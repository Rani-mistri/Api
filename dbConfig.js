let {MongoClient} = require("mongodb") //mongodb k ander se mongo client ko distrure karna hai
// let url ="mongodb+srv://mistrirani4_db_user:HDdugdEZjvXcOcHN@cluster1.sf38wi6.mongodb.net/?appName=Cluster1"

let client =new MongoClient(url)
let dbconnection=async()=>{
    await client.connect() //server connect
    //databse COnnect
    let db=await client.db(process.env.DBNAME)
    return db;
};
module.exports={dbconnection}

//databse connection and server connection