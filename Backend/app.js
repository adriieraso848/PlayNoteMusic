require("dotenv").config();
const express = require("express");
const { sequelize } = require("./src/conexion/db");


const recuperacionRoutes = require("./src/routes/recuperacionRoutes");
const usuarioRoutes = require("./src/routes/usuarioRoutes");


const app = express();
app.use(express.json());


app.use("/api/recuperaciones", recuperacionRoutes);
app.use("/api/usuarios", usuarioRoutes);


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