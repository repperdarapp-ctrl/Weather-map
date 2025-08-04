const bcrypt = require("bcrypt");
const { createNewUser } = require("./userService.js");
const User = require("../model/userModels.js");

const login = async (username, password) => {
  try {
    const user = await User.findOne(username);
    if (user) {
      checkPass = password == user.password ? true : false;
      return {
        checkPass,
        user,
      };
    }
    throw new Error("Username not found!");
  } catch (error) {
    throw new Error(error.message);
  }
};

const register = (email, username, password, image, location) => {
  try {
    const { lon, lat } = location;
    const response = createNewUser(email, username, password, image, lon, lat);
    return;
  } catch (error) {
    throw new Error("Failed to create account, Gomenasai!");
  }
};

module.exports = {
  login,
  register,
};
