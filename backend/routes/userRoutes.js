const express = require("express");
const router = express.Router();
const { LeaderBoard, getUserData, updatedUserPoint } = require("../service/userService.js");

router.get("/leaderboard/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await LeaderBoard(id);
    console.log(data);
    res.status(200).send(data);
  } catch (error) {
    res.status(400).send(error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await getUserData(id);
    res.status(200).send(data);
  } catch (error) {
    res.status(400).send(error);
  }
});

// im really sorry for this
router.patch("/point/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { point } = req.body;

    const updatedUser = await updatedUserPoint(id, point);
    res.status(200).send(updatedUser);
  } catch (error) {
    console.error("error updating user point: ", error);
  }
})

module.exports = router;
