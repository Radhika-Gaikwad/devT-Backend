console.log("Starting a new prpject ")

const express = require('express');

// creating new web server using express;
const app = express();

// to handle incoming request

app.use("/user", (req, res) => {
  res.send("hello user, welcome to my website");
})


app.get("/", (req, res)=>{
  res.send("Datta is fecthed sucessfully")
})


app.post("/user", (req, res)=>{
  res.send("Data is posted sucessfully")
})

app.delete("/user", (req, res)=>{
  res.send("Data is deleted sucessfully")
});

app.listen('3000', () => {
  console.log("Server is running on port 3000");
})