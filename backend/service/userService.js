const User = require("../model/userModels.js");
const userAlready = async (email, username) => {
  if (email != null || username != null) {
    const alreadyEmail = await User.find({ email: email });
    if (alreadyEmail) {
      throw new Error("Email is Already use!");
    }
    const alreadyUsername = await User.find({ username: username });
    if (alreadyUsername) {
      throw new Error("Username is Already use!");
    }
  }
};

const createNewUser = async (email, username, password, image, lon, lat) => {
  if (!email || !username || !password) {
    throw new Error("Field email, username, password must be filled");
  }
  if (userAlready(email, username))
    try {
      const newUser = {
        email: email,
        username: username,
        password: password,
        image: image || "",
        location: {
          type: "Point",
          coordinates: [lon, lat],
        },
      };
      const response = await User.create(newUser);
      return response;
    } catch (error) {
      throw new Error("Something wrong when create user");
    }
};

const getUserData = async (id) => {
  try {
    const user = await User.find();
    return user;
  } catch (error) {
    throw new Error("Something wrong when create user");
  }
};

const LeaderBoard = async (id) => {
  try {
    const [userData, currentUser] = await Promise.all([
      User.find().sort({ point: -1 }),
      getUserData(id),
    ]);
    const username = currentUser.username;
    let rank = 1;
    const formated = userData.map((user) => {
      const format = {
        rank: rank,
        username: user.username,
        point: user.point,
      };
      rank++;
      return format;
    });
    console.log(formated);
    const topThreePlayer = formated.slice(0, 3);
    const underTopThree = formated.slice(3, 10);
    const currentUserRank = formated.find({ username: username });
    console.log(topThreePlayer);
    return { topThreePlayer, underTopThree, currentUserRank };
  } catch (error) {
    throw new Error("Failed to get Leaderboard");
  }
};

// im so sorry guys
const updateUserPoint = async (id, point) => {
  try {
    const user = await User.find();
    if (!user) {
      throw new Error("User not found");
    }

    user.point = (user.point || 0) + point;
    await user.save();

    return {
      id: user._id,
      username: user.username,
      point: user.point,
      image: user.image,
      email: user.email,
    };
  } catch (error) {
    console.error("Error updating user point:", error);
    throw new Error("Failed to update user point");
  }
};

module.exports = {
  createNewUser,
  getUserData,
  LeaderBoard,
  updateUserPoint,
};
