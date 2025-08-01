const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = 6000;

app.use("/auth", require("./src/auth/routes"));
app.use("/users", require("./src/Users/routes"));
app.use("/products", require("./src/products/routes"));

app.listen(port, async () => {
  await mongoose.connect("mongodb://localhost:27017/Products", {
    autoIndex: false,
  });
  console.log("Db is connected");
});
