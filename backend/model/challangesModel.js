const mongoose = require("mongoose");

const Challanges = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  typeChallange: {
    type: String,
    enum: [
      "dailyAction",
      "outdoorActivity",
      "education",
      "community",
      "reporting",
      "planting",
      "wasteManagement",
      "transportation",
      "energySaving",
    ],
    require: true,
  },
  point: {
    type: Number,
    default: 0,
  },
});

const model = mongoose.model("Challange", Challanges);
module.exports = model;
