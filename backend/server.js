const express = require("express");
const { dbconnect } = require("./config/database");
const { PORT } = require("./config/config.js");
const predictionRoutes = require("./routes/predictionRoutes.js");
const userRoutes = require("./routes/userRoutes.js");
const authRoutes = require("./routes/authRoutes.js");
const challangeRoutes = require("./routes/challangeRoutes.js");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

const port = PORT || 8000;
dbconnect()
  .then(() => {
    app.use("/users", userRoutes);
    app.use("/auth", authRoutes);
    app.use("/prediction", predictionRoutes);
    app.use("/challanges", challangeRoutes);
    app.listen(port, () => {
      console.log("Server started on port", port);
    });
  })
  .catch((error) => {
    console.log("Server connection failed", error.message);
  });
