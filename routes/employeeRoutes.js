const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// Home page (clears search on refresh)
router.get("/", (req, res) => {
  res.render("home", { employee: null, cleared: true });
});

// Search employee
router.post("/search", async (req, res) => {
  const { name } = req.body;
  const employee = await Employee.findOne({ name });
  res.render("home", { employee, cleared: false });
});

// Update page
router.get("/update", (req, res) => {
  res.render("update");
});

// Handle update
router.post("/update", async (req, res) => {
  const { name, salary, age, mobileNumber } = req.body;
  await Employee.findOneAndUpdate(
    { name },
    { salary, age, mobileNumber },
    { upsert: true, new: true }
  );
  res.redirect("/");
});

module.exports = router;
