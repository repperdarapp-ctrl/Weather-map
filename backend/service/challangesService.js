const clg = require("../model/challangesModel.js");
const User = require("../model/userModels.js");
const Achievment = require("../model/achievmentModels.js");
const getAllChallanges = async () => {
  try {
    const data = await clg.find();
    return data;
  } catch (error) {
    throw new Error("Something Wrong Gomenasai");
  }
};

const getNotTakenChallanges = async (currentUser) => {
  try {
    const user = await User.findById(currentUser);
    const taken = user.completedChallanges.map((cmpl) => cmpl._id.toString());
    const data = await getAllChallanges();
    const notTaken = data.filter(
      (item) => !taken.includes(item._id.toString())
    );
    const topThree = data.sort({ point: 1 }).slice(0, 3);

    return { notTaken, topThree };
  } catch (error) {
    throw new Error("Something Wrong" + error);
  }
};

const cekComplete = async (idClg, idUser) => {
  try {
    const challanges = await clg.findById(idClg);
    const challangesType = challanges.typeChallange + "_count";
    const result = await User.findByIdAndUpdate(
      idUser,
      { $inc: { point: challanges.point, [challangesType]: 1 } },
      { $push: { completedChallanges: { challange: idClg, status: "Done" } } },
      { new: true }
    );
    //SAMPEEE SINI YAAA, LANJUTIN BUAT BIKIN ADD ACHIEVMENT

    console.log(result);
    console.log("Submit success");
  } catch (error) {
    throw new Error("Checklist failed!" + error);
  }
};

module.exports = {
  getAllChallanges,
  cekComplete,
  getNotTakenChallanges,
};
