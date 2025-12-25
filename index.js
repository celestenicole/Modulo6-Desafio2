
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const repertorioPath = path.join(__dirname, "repertorio.json");

app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

const leerRepertorio = () => {
  return JSON.parse(fs.readFileSync(repertorioPath, "utf8"));
};

const guardarRepertorio = (data) => {
  fs.writeFileSync(repertorioPath, JSON.stringify(data, null, 2));
};

app.get("/canciones", (req, res) => {
  res.json(leerRepertorio());
});

app.post("/canciones", (req, res) => {
  const { cancion, artista, tono } = req.body;
  const repertorio = leerRepertorio();

  repertorio.push({
    id: Date.now(),
    cancion,
    artista,
    tono
  });

  guardarRepertorio(repertorio);
  res.send("Canción agregada correctamente");
});

app.put("/canciones/:id", (req, res) => {
  const { id } = req.params;
  const { cancion, artista, tono } = req.body;

  const repertorio = leerRepertorio().map(c =>
    c.id == id ? { ...c, cancion, artista, tono } : c
  );

  guardarRepertorio(repertorio);
  res.send("Canción actualizada");
});

app.delete("/canciones/:id", (req, res) => {
  const { id } = req.params;
  const repertorio = leerRepertorio().filter(c => c.id != id);

  guardarRepertorio(repertorio);
  res.send("Canción eliminada");
});

app.listen(PORT, () => {
  console.log(`Servidor levantado en http://localhost:${PORT}`);
});
