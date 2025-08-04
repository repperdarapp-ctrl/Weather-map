const express = require("express");
const router = express.Router();
const { login, register } = require("../service/authService.js");

router.post("/register", (req, res) => {
  try {
    const { username, email, password, image, lat, lon } = req.body;
    register(email, username, password, image, lat, lon);
    res.status(200).send("User Registered Successfully");
  } catch (error) {
    return res.status(400).json({ message: error });
  }
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  try {
    const user = login(username, password);
    if (user === false) {
      throw new Error("Wrong Password!");
    }
    res.status(200).send(user);
  } catch (error) {
    res.status(400).json({ message: error });
  }
});

module.exports = router;
