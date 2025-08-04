const mongoose = require("mongoose");

const CitySchema = new mongoose.Schema({
  city: {
    type: String,
  },
  country: {
    type: String,
  },
  location: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
  },
});

module.exports = mongoose.model("City", CitySchema);
