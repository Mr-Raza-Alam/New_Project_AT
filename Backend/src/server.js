// Backened for AcadeTrack 
const express = require("express");
const cors = require("cors");
const app = express();

const port = process.env.PORT || 5000;

// Allow requests from React app on port 5173
app.use(cors({
    origin: 'http://localhost:5173',  // Your React app URL
     methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// home test 
app.get("/",(req,res)=>{
    res.send("welcome to acadetrack's home page");
});

app.get("/auth",(req,res)=>{
  // res.send("Already have an account?? sign-in");
  res.json({userInfo:{
           name:"Raza-Alam",
           course:"B.Tech",
           dept : "CSE",
           year : "3rd",
           sem:"5th",
           ph:"7004891854"}
          });
});

app.listen(port,()=>{
  console.log(`server is working on port : ${port}`);
});

