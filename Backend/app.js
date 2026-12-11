require("dotenv").config();

const express = require("express");
const { sequelize } = require("./src/conexion/db");

const recuperacionRoutes = require("./src/routes/recuperacionRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const rolRoutes = require("./src/routes/rolRoutes");

const app = express();

app.use(express.json());

// Rutas del sistema
app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/roles", rolRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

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