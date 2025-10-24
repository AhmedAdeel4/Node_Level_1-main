const express = require("express");
const app = express();
const port = 4000;
const mongoose = require("mongoose");
const UserSchema = require("./models/schema");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname });
});

app.get("/index.html", (req, res) => {
  res.send("<h1>All Data Is Done</h1>");
});

mongoose
  .connect(
    "mongodb+srv://AhmedAdel:sBjPkDXS1JWcO2lV@cluster0.pukgjpc.mongodb.net/all-data?appName=Cluster0"
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.post("/", (req, res) => {
  console.log(req.body);

  const Mydata = new UserSchema(req.body);
  Mydata.save().then(()=>{
    res.redirect("/index.html")
  }).catch((err)=>{console.log(err)});

  
});
