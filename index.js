require("dotenv").config();
const express = require("express"); // import du package express
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const charactersRoutes = require("./routes/characters");
const characterRoute = require("./routes/character");
const comicsRoute = require("./routes/comics");
const comicRoute = require("./routes/comic");

app.use(charactersRoutes);
app.use(characterRoute);
app.use(comicsRoute);
app.use(comicRoute);

app.get("/", (req, res) => {
  // route en GET dont le chemion est /
  res.json({ message: "Yes, this is the Marvel DB!" }); // réponse du serveur : {message : "Hi"}
});

app.all(/.*/, function (req, res) {
  res.status(404).json({ message: "This route does not exist" });
});

app.listen(process.env.PORT || 3000, () => {
  // Mon serveur va écouter le port 3000
  console.log("Server has started"); // Quand je vais lancer ce serveur, la callback va être appelée
});
