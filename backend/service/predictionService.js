const axios = require("axios");
const cities = require("../model/citiesModel.js");
const { OPENWEATHER_KEY } = require("../config/config.js");
const {
  getPolutionData,
  getForecastingPolution,
  getWeather,
} = require("./ext-api/openweather.js");
const { getSoilData } = require("./ext-api/soilGrids.js");

const getDataCity = async (name) => {
  const findedCity = await findCityByName(name);
  // console.log(findedCity);
  const lat = findedCity.lat;
  const lon = findedCity.lon;

  if (!lat || !lon || isNaN(lat) || isNaN(lon)) {
    throw new Error("Latitude or longitude is invalid");
  }
  const forecastResult = await getForecastingPolution(lat, lon);
  const mainPollution = await getPolutionData(lat, lon);
  const listCity = await cities
    .find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lon), parseFloat(lat)],
          },
          $maxDistance: 10000000,
        },
      },
    })
    .limit(100);
  const filter = listCity.filter((city) => city.city !== name);
  filter.push({
    city: name,
    location: {
      type: "Point",
      coordinates: [lon, lat],
    },
  });

  return {
    mainCityPollution: mainPollution,
    listCity: filter,
    forecastingCity: forecastResult,
  };
};

const getInputData = async (lat, lon) => {
  try {
    const pollution = await getPolutionData(lat, lon);
    const weather = await getWeather(lat, lon);
    const result = {
      PM10: pollution.list[0].components.pm10,
      PM2_5: pollution.list[0].components.pm2_5,
      NO2: pollution.list[0].components.no2,
      SO2: pollution.list[0].components.so2,
      CO: pollution.list[0].components.co,
      Temperature: weather.main.temp,
      Humidity: weather.main.humidity,
    };
    console.log(result);
    return result;
  } catch (error) {
    return new Error("Get Pollution Weather data failed!");
  }
};

const requestPrediction = async (name) => {
  const mainCity = await getDataCity(name);
  const cities = await mainCity.listCity;

  const APIallCities = cities.map(async (city) => {
    const lat = city.location.coordinates[1];
    const lon = city.location.coordinates[0];
    const HealthInput = await getInputData(lat, lon);

    try {
      const healtPrediction = (
        await axios.post("http://127.0.0.1:5000/predict/health", HealthInput, {
          headers: {
            "Content-Type": "application/json",
          },
        })
      ).data;
      // console.log(healtPrediction);
      // console.log(city.city, healtPrediction);
      const plantRecomendation = (
        await axios.post("http://127.0.0.1:5000/predict/plant", HealthInput, {
          headers: {
            "Content-Type": "application/json",
          },
        })
      ).data;

      return {
        geometry: {
          type: "Point",
          coordinates: [
            city.location.coordinates[0],
            city.location.coordinates[1],
          ],
        },
        city: city.city,
        healthStatus: {
          status: healtPrediction.predicted_label,
          AQI: mainCity.mainCityPollution.list[0].main.aqi,
          property: HealthInput,
        },
        plantRecommendation: plantRecomendation,
      };
    } catch (error) {
      console.error(`Error processing city ${city.city}:`, error.message);
      throw new Error(
        `Something wrong processing ${city.city}: ${error.message}`
      );
    }
  });

  const results = await Promise.all(APIallCities);
  console.log("Final results:", results);
  return results;
};

const findCityByName = async (name) => {
  const url = `http://api.openweathermap.org/geo/1.0/direct?q=${name}&appid=${OPENWEATHER_KEY}`;
  try {
    const response = (await axios.get(url)).data;
    return {
      city: response[0].name,
      lat: response[0].lat,
      lon: response[0].lon,
    };
  } catch (error) {
    throw new Error(`Something Wrong Gomenasai ${error.message}`);
  }
};

// requestPrediction("Surakarta");

module.exports = {
  requestPrediction,
};
