const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productRoute = require('./routes/product.route.js');
const app = express();


//middlewares
app.use(express.json());
app.use(express.urlencoded({entended: false}));


//routes
app.use('/api/products',productRoute);

app.get("/", (req, res) => {
  res.send("hello from node APIserver ");
});


//db connection
mongoose
  .connect(
    "mongodb+srv://vigneshrkdev_db_user:yy0EwQPCZwZk3p4o@backenddb.pz7xjze.mongodb.net/NODE-API?appName=BackendDB",
  )
  .then(() => {
    console.log("***connected to database!***");
    app.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("connection failed");
  });
