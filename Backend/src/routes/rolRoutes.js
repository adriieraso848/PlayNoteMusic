const express = require("express");
const router = express.Router();

const {
    crearRol,
    obtenerRoles,
    obtenerRolPorId,
    actualizarRol,
    eliminarRol
} = require("../controllers/rolController");

// Crear un rol
router.post("/", crearRol);

// Consultar todos los roles
router.get("/", obtenerRoles);

// Consultar un rol por su ID
router.get("/:id", obtenerRolPorId);

// Actualizar un rol
router.put("/:id", actualizarRol);

// Eliminar un rol
router.delete("/:id", eliminarRol);

module.exports = router;