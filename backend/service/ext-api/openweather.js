const axios = require("axios");
const { OPENWEATHER_KEY } = require("../../config/config.js");
const getPolutionData = async (lat, lon) => {
  try {
    const result = (
      await axios.get(
        `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}`
      )
    ).data;
    // console.log("pollution : ", result);
    return result;
  } catch (error) {
    console.log(error.message);
    throw new Error("Something Wrong, Gomenasai");
  }
};

const getForecastingPolution = async (lat, lon) => {
  try {
    const result = (
      await axios.get(
        `http://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}`
      )
    ).data;

    return result;
  } catch (error) {
    throw new Error("Something Wrong, Gomenasai" + error.message);
  }
};

const getWeather = async (lat, lon) => {
  try {
    const result = (
      await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}&units=metric`
      )
    ).data;

    return result;
  } catch (error) {
    throw new Error("Something Wrong, Gomenasai" + error.message);
  }
};

module.exports = {
  getPolutionData,
  getForecastingPolution,
  getWeather,
};
