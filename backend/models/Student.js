const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  mark: Number,
  attendance: Number
});

module.exports = mongoose.model("Student", studentSchema);