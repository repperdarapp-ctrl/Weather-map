const {
  getAllChallanges,
  getNotTakenChallanges,
} = require("../service/challangesService.js");
const express = require("express");
const router = express.Router();

router.get("/all", async (req, res) => {
  try {
    const data = await getAllChallanges();
    res.status(200).send(data);
  } catch (error) {
    res.status(400).send(error);
  }
});

router.get("/all/:id", async (req, res) => {
  try {
    const data = await getNotTakenChallanges();
    res.status(200).send(data);
  } catch (error) {
    res.status(400).send(error);
  }
});

module.exports = router;
