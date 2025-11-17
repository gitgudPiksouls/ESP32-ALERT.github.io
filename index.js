const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir página web desde /public
app.use(express.static(path.join(__dirname, "public")));

let lastAlert = null;

// Ruta para recibir alerta del ESP32
app.post("/alert", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).send({ ok: false, error: "Falta 'message'" });
  }

  lastAlert = {
    text: message,
    time: new Date().toLocaleString()
  };

  console.log("ALERTA RECIBIDA:", lastAlert);

  res.send({ ok: true });
});

// Ruta para que la página web consulte el estado
app.get("/status", (req, res) => {
  res.send({ alert: lastAlert });
});

// Puerto dinámico para Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor listo en puerto:", PORT);
});
