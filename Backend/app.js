
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const recuperacionRoutes = require("./src/routes/recuperacionRoutes");
const perfilRoutes = require("./src/routes/perfilRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/perfiles", perfilRoutes);
app.use("/api/usuarios", usuarioRoutes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Servidor ejecutándose correctamente en el puerto " + port);
});
