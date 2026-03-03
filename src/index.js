const express = require("express");

const { about, home } = require("./controllers");

const { ServerConfig} = require("./config");
const apiRoutes = require("./routes");

const app = express();

// everything is bloated in the same file

// app.get("/api/v1/blogs",(err, req, res, next)=>{

// })

// app.put("/api/v1/blogs",(err, req, res, next)=>{

// })

// app.post("/api/v1/blogs",(err, req, res, next)=>{

// })

// app.delete("/api/v1/blogs",(err, req, res, next)=>{

// })

app.use("/api", apiRoutes);

app.listen(ServerConfig.PORT, () =>{

console.log(`server is running on ${ServerConfig.PORT}`);


});
