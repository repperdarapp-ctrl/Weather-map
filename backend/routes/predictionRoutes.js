const { requestPrediction } = require("../service/predictionService");
const express = require("express");
const router = express.Router();
router.get("/request/:city", async (req, res) => {
  const city = req.params.city;
  console.log("CITY PARAMS : ", city);
  try {
    const data = await requestPrediction(city);
    console.log("data", data);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
