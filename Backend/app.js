
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { sequelize } = require("./src/conexion/db");

const recuperacionRoutes = require("./src/routes/recuperacionRoutes");
const perfilRoutes = require("./src/routes/perfilRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const rolRoutes = require("./src/routes/rolRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas del sistema
app.use("/api/auth", authRoutes);
app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/perfiles", perfilRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/roles", rolRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Conexión a la base de datos
sequelize.authenticate()
    .then(() => {
        console.log("Conexión exitosa a PlayNoteMusic");

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Error de conexión:", error);
    });

