const express = require("express");
const router = express.Router();
const axios = require("axios");
const { log } = require("console");

router.get("/character/:id", async (req, res) => {
  try {
    console.log(req.params);

    const id = req.params.id || "";

    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/character/${id}?apiKey=${process.env.API_KEY}`
    );

    // console.log(response.data);

    res.json(response.data);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
