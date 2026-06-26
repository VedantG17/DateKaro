const express = require("express");
const app = express();
app.use("/test",(req,res)=>{
  res.send("Test from server");
});

app.use("/hello",(req,res)=>{
  res.send("hello hello hello from dashbaord")
})
app.listen(3000,()=>{
  console.log("server successfully listening on PORT 3000")
})
