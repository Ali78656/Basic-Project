const mongoose = require("mongoose");

//  Define Mongoose Schema & Model
const userSchema = new mongoose.Schema({
  id: Number,
  first_name: { type: String, required: true },
  last_name: { type: String },
  email: { type: String, unique: true },
  gender: { type: String },
  job_title: { type: String },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
