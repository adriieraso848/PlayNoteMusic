
const express = require("express");
const router = express.Router();

const verificarToken = require("../middlewares/verificarToken");

const {
    crearRol,
    obtenerRoles,
    obtenerRolPorId,
    actualizarRol,
    eliminarRol
} = require("../controllers/rolController");

// COMPROBAR QUE SEA ADMINISTRADOR
function verificarAdmin(req, res, next) {
    if (Number(req.usuario.idRol) != 3) {
        return res.status(403).json({
            mensaje: "No tienes permisos de administrador"
        });
    }

    next();

}
// PROTEGER TODAS LAS RUTAS
router.use(verificarToken);
router.use(verificarAdmin);


router.post("/", crearRol);
router.get("/", obtenerRoles);
router.get("/:id", obtenerRolPorId);
router.put("/:id", actualizarRol);
router.delete("/:id", eliminarRol);

module.exports = router;
