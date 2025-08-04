const mongoose = require("mongoose");

const Prediction = new mongoose.Schema(
  {
    air_quality: {
      aqi: {
        type: Number,
      },
      risk: {
        type: String,
        enum: ["Moderate", "Good", "Perfect", "Bad"],
      },
      description: {
        type: String,
      },
    },

    health_risk: {
      risk: {
        type: String,
        enum: ["Moderate", "Good", "Perfect", "Bad"],
      },
      description: {
        type: String,
      },
    },
    activity_recomendation: {
      recomendation: {
        type: String,
      },
      description: {
        type: String,
      },
    },
    plant_recomendation: {
      recomendation: {
        type: String,
      },
      description: {
        type: String,
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Prediction", Prediction);
