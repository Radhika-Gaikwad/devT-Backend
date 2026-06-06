console.log("Starting a new prpject ")

const express = require('express');

// creating new web server using express;
const app = express();

// to handle incoming request

app.use("/test", (req, res) => {
  res.send("hello user, welcome to my website");
})



app.listen('3000', () => {
  console.log("Server is running on port 3000");
})