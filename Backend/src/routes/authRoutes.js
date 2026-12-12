
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const verificarToken = require("../middlewares/verificarToken");

// Registrar usuarios
router.post("/register", authController.registrarse);

// Iniciar sesión
router.post("/login", authController.iniciarSesion);

// Verificar token
router.get("/verificar", verificarToken, (req, res) => {
    return res.status(200).json({
        mensaje: "Token válido",
        usuario: req.usuario
    });
});

module.exports = router;
