const express = require("express");
const router = express.Router();
const {
  crearSolicitud,
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  actualizarEstado,
  eliminarSolicitud,
  restablecerPassword
} = require("../controllers/recuperacionController");

router.post("/", crearSolicitud);
router.get("/", obtenerSolicitudes);
router.get("/:id", obtenerSolicitudPorId);
router.put("/:id", actualizarEstado);
router.delete("/:id", eliminarSolicitud);
router.post("/restablecer", restablecerPassword);

module.exports = router;