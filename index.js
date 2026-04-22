const express = require("express");

const app = express();
const PORT = 3000;

// Endpoint básico
app.get("/", (req, res) => {
  res.send("Hola desde mi API 🚀");
});

// Otro endpoint de ejemplo
app.get("/saludo", (req, res) => {
  res.json({ mensaje: "Hola mundo en JSON 👋" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});