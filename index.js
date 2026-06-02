const express = require("express")

let app = express();
app.use();

const port= 3000

app.get("/", (req, res)=>{
    res.send("build complete.......")
}).listen(port, ()=>{
    console.log("server started success!!!")
})

