const express = require("express");
const recuperacionRoutes = require("./src/routes/recuperacionRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Si ya tienen database.js y usuarioModel.js listos, descomenta y ajusta estas líneas:
// const sequelize = require("./src/config/database");
// require("./src/models/usuarioModel");
// require("./src/models/recuperacionModel");

app.use("/api/recuperaciones", recuperacionRoutes);
const rolRoutes = require("./src/routes/rolRoutes");
app.use("/api/roles", rolRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});