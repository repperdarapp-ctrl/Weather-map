const axios = require("axios");

const getSoilData = async (lat, lon) => {
  try {
    const result = (
      await axios.get(`https://rest.soilgrids.org/query?lon=${lon}&lat=${lon}`)
    ).data;
    console.log(result);
  } catch (error) {
    throw new Error("Something wrong, Gomenasai" + error.message);
  }
};

module.exports = {
  getSoilData,
};
