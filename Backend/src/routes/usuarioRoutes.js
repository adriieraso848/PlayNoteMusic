
const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController");

// Importar el middleware JWT de Adriana
const verificarToken = require("../middlewares/verificarToken");

router.get("/", verificarToken, usuarioController.consultarUsuarios);

router.get("/:id", verificarToken, usuarioController.consultarUsuario);

router.put("/:id", verificarToken, usuarioController.actualizarUsuario);

router.delete("/:id", verificarToken, usuarioController.eliminarUsuario);

module.exports = router;
