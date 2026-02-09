// const express=require("express")
// const { dbconnection } = require("./dbConfig")
// const App=express()
// require("dotenv").config()

// const PORT=process.env.PORT

// App.post('/users/create',
//     async(req,res)=>{
//             const db= dbconnection() // database return hoke aa raha hai server+ db create kar rahe ho
//            const usersCollection = db.collection("users");
//             console.log(req.body);
//             res.send({
//                 _status:true,
//                 _message:"enquiry Created"
//             })
// })
// // App.get('/users/view')
// // App.delete('/users/delete/:id')


// App.listen(PORT,()=>{
//     console.log("server start");
// })






const express = require("express");
const { dbconnection } = require("./dbConfig");
const { ObjectId } = require("mongodb");
require("dotenv").config();

const App = express();
const PORT = process.env.PORT || 8000;

/* ✅ MIDDLEWARE (VERY IMPORTANT) */
App.use(express.json());

App.post("/users/create", async (req, res) => {
  try {
    const db = await dbconnection(); // make sure dbconnection returns a DB
    const usersCollection = db.collection("users"); // no need createCollection every time

    console.log(req.body);
    console.log("DB connected to:", db.databaseName);


    await usersCollection.insertOne(req.body);

    res.status(201).send({
      _status: true,
      _message: "User created successfully",
      data: req.body
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      _status: false,
      _message: "Server error"
    });
  }
});


 App.get("/users/view", async (req, res) => {
  try {
    let db = await dbconnection();
    const usersCollection = db.collection("users");

    let data = await usersCollection.find().toArray();

    res.status(200).send({
      _status: true,
      _message: "enquiry found",
      data: data
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      _status: false,
      _message: "Server error"
    });
  }
});



App.delete("/users/delete/:id", async (req, res) => {
  try {
    const db = await dbconnection();
    const usersCollection = db.collection("users");

    const id = req.params.id;

    const delRes = await usersCollection.deleteOne({
      _id: new ObjectId(id)
    });

    res.status(200).send({
      _status: true,
      _message: "User deleted successfully",
      data: delRes
    });
  } catch (error) {
    console.error(error);
    res.status(500).send({
      _status: false,
      _message: "Server error"
    });
  }
});


App.listen(PORT, () => {
  console.log("Server started on port", PORT);
});
