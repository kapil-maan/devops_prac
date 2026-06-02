const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("build complete.......");
});

app.listen(port, () => {
  console.log("server started success!!! on http://localhost:3000/");
});