const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String },
  password: String,
  number: Number,
  email: String,
});

const User = mongoose.model("user", userSchema);
module.exports = User;
