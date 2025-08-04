const mongoose = require("mongoose");

const Achievment = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  description: {
    type: String,
    require: true,
  },
  logo: {
    type: String,
  },
  requirement: {
    type: mongoose.Schema.Types.Mixed,
  },
  typeChallanges: {
    type: String,
    enum: ["total_point", "total_challenges", "type_specific", "streak"],
  },
});

const model = mongoose.model("Achievment", Achievment);
module.exports = model;
