const express = require("express");
const recuperacionRoutes = require("./src/routes/recuperacionRoutes");
const perfilRoutes = require("./src/routes/perfilRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Si ya tienen database.js y usuarioModel.js listos, descomenta y ajusta estas líneas:
// const sequelize = require("./src/config/database");
// require("./src/models/usuarioModel");
// require("./src/models/recuperacionModel");

app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/perfiles", perfilRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});