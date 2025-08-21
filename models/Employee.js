const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  salary: Number,
  age: Number,
  mobileNumber: String,
});

module.exports = mongoose.model("Employee", employeeSchema);
