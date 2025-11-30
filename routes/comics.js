const express = require("express");
const router = express.Router();
const axios = require("axios");
const { log } = require("console");

router.get("/comics", async (req, res) => {
  try {
    const title = req.query.title || "";
    const skip = req.query.skip || 0;
    const limit = req.query.limit || 100;

    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics?apiKey=${process.env.API_KEY}&title=${title}&skip=${skip}&limit=${limit}`
    );
    // console.log(response.data);

    res.json(response.data);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: error.message });
  }
});

router.get("/comics/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics/${id}?apiKey=${process.env.API_KEY}`
    );

    console.log(response.data);

    res.json(response.data);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
