const express = require("express");
const router = express.Router();
const Axios = require("axios");
const { setupCache } = require("axios-cache-interceptor");
// http://api.exchangerate.host/convert?&amount=1000&to=BTC&from=USD&access_key=key
const acceptedCurrencies = ["jpy", "usd", "gbp"];
const instance = Axios.create();
const axios = setupCache(instance);

router.post("/", async (req, res, next) => {
  try {
    const params = req.body;
    // Check if the parameters exist
    if (!params.from || !params.amount) {
      const error = new Error("Invalid Parameters, check your parameters");
      error.status = 400;
      throw error;
    }
    // Check if the currency is acceptable tender
    if (!acceptedCurrencies.includes(params.from.toLowerCase())) {
      const error = new Error("Invalid Parameters, check your parameters");
      error.status = 400;
      throw error;
    }

    const result = await getRate(params.from, params.amount);
    console.log(result);
    res.send(result);
  } catch (error) {
    next(error);
  }
});

async function getRate(from = "usd", amount = "1000") {
  try {
    const response = await axios.get(
      `http://api.exchangerate.host/convert?&amount=${amount}&to=BTC&from=${from}&access_key=${process.env.API_KEY}`,
    );
    console.log("Cached? ", response.cached);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}

module.exports = router;
