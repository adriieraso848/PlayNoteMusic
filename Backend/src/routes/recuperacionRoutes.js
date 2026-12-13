
const express = require("express");
const router = express.Router();

const RecuperacionController = require("../controllers/recuperacionController");
const verificarToken = require("../middlewares/verificarToken");

const recuperacionController = new RecuperacionController();

// COMPROBAR ADMINISTRADOR
function verificarAdmin(req, res, next) {
    if (Number(req.usuario.idRol) != 3) {
        return res.status(403).json({
            mensaje: "No tienes permisos de administrador"
        });
    }

    next();

}
// SOLICITAR CODIGO Y RESTABLECER CONTRASEÑA
router.post("/", recuperacionController.crearSolicitud);
router.post("/restablecer", recuperacionController.restablecerPassword);

// OPERACIONES ADMINISTRATIVAS
router.get("/", verificarToken, verificarAdmin, recuperacionController.lista);
router.get("/:id", verificarToken, verificarAdmin, recuperacionController.buscarId);
router.put("/:id", verificarToken, verificarAdmin, recuperacionController.actualizar);
router.delete("/:id", verificarToken, verificarAdmin, recuperacionController.eliminar);

module.exports = router;
