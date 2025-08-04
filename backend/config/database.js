const mongoose = require("mongoose");
const { MONGO_URI } = require("./config.js");
const dbconnect = async () => {
  const URI = MONGO_URI;
  try {
    await mongoose.connect(URI);
    console.log("Mongodb Connected");
  } catch (error) {
    console.error("Mongodb connection failed", error.message);
    throw error;
  }
};

module.exports = { dbconnect };
