const express = require("express");
const cors = require("cors");

const app = express();

// Autoriser les requêtes
app.use(cors());

// Permet de lire le JSON (TRÈS IMPORTANT)
app.use(express.json());

// Base de données simulée
let users = [
    {
  "name": "Youssouf",
  "age": 22
}
];


// 🔹 ROUTE GET (récupérer les données)
app.get("/users", (req, res) => {
  res.json(users);
});


// 🔹 ROUTE POST (envoyer des données)
app.post("/users", (req, res) => {
  const user = req.body;

  users.push(user);

  res.json({
    message: "Utilisateur ajouté",
    data: user
  });
});


// Lancer le serveur
// app.listen(3000, () => {
//   console.log("Serveur lancé sur http://localhost:3000");
// });
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});