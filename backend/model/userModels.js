const mongoose = require("mongoose");

const User = new mongoose.Schema({
  username: {
    type: String,
    require: true,
    unique: true,
  },
  email: {
    type: String,
    require: true,
  },
  password: {
    type: String,
    require: true,
  },
  image: {
    type: String,
  },
  location: {
    type: {
      type: String,
      enum: ["Point"],
    },
    coordinates: {
      type: [Number],
    },
  },
  point: {
    type: Number,
    default: 0,
  },
  streaks: {
    type: Number,
    default: 0,
  },
  dailyAction_count: {
    type: Number,
    default: 0,
  },
  outdoorActivity_count: {
    type: Number,
    default: 0,
  },
  education_count: {
    type: Number,
    default: 0,
  },
  community_count: {
    type: Number,
    default: 0,
  },
  planting_count: {
    type: Number,
    default: 0,
  },
  wasteManagement_count: {
    type: Number,
    default: 0,
  },
  transportation_count: {
    type: Number,
    default: 0,
  },
  energySaving_count: {
    type: Number,
    default: 0,
  },
  achievment: [{ type: mongoose.Schema.Types.ObjectId }],
  completedChallanges: [
    {
      challange: { type: mongoose.Schema.Types.ObjectId },
      status: {
        type: String,
        enum: ["Done", "Progres"],
        default: "Progres",
      },
    },
  ],
});

const UserModel = mongoose.model("user", User);
module.exports = UserModel;
