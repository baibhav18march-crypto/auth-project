const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const user = new User({
    username,
    password
  });

  await user.save();

  res.json({ message: "registered" });
});

router.post("/login", async (req, res) => {

  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (user) {
    res.json({ message: "success" });
  } else {
    res.json({ message: "fail" });
  }

});

module.exports = router;