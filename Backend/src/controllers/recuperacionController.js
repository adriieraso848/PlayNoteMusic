const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const Recuperacion = require("../models/recuperacionModel");
const Usuario = require("../models/usuarioModel");

// POST /api/recuperaciones - Solicitar recuperación
const crearSolicitud = async (req, res) => {
  try {
    const correoUsuario = req.body.email || req.body.correo;

    if (!correoUsuario) {
      return res.status(400).json({ mensaje: "El email es obligatorio" });
    }

    const usuario = await Usuario.findOne({ where: { email: correoUsuario } });
    if (!usuario) {
      return res.status(404).json({ mensaje: "El correo no corresponde a ninguna cuenta" });
    }

    const tokenPlano = crypto.randomBytes(20).toString("hex");
    const codigoHash = await bcrypt.hash(tokenPlano, 10);
    const fechaExpiracion = new Date(Date.now() + 15 * 60 * 1000);

    const nuevaSolicitud = await Recuperacion.create({
      idUsuario: usuario.idUsuario,
      codigo: codigoHash,
      fechaExpiracion,
      estado: "pendiente"
    });

    return res.status(201).json({
      mensaje: "Solicitud de recuperación creada",
      idRecuperacion: nuevaSolicitud.idRecuperacion,
      tokenRecuperacion: tokenPlano,
      fechaExpiracion: nuevaSolicitud.fechaExpiracion
    });
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al crear la solicitud", error: error.message });
  }
};

// GET /api/recuperaciones - Consultar solicitudes
const obtenerSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Recuperacion.findAll({
      attributes: ["idRecuperacion", "idUsuario", "fechaExpiracion", "estado"]
    });
    return res.json(solicitudes);
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al consultar solicitudes", error: error.message });
  }
};

// GET /api/recuperaciones/:id - Consultar una solicitud por idRecuperacion
const obtenerSolicitudPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const solicitud = await Recuperacion.findOne({
      where: { idRecuperacion: id },
      attributes: ["idRecuperacion", "idUsuario", "fechaExpiracion", "estado"]
    });

    if (!solicitud) {
      return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }

    return res.json(solicitud);
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al consultar la solicitud", error: error.message });
  }
};

// PUT /api/recuperaciones/:id - Actualizar solo el estado
const actualizarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const estadosPermitidos = ["pendiente", "utilizada", "vencida"];
    if (!estadosPermitidos.includes(estado)) {
      return res.status(400).json({ mensaje: "Estado no válido" });
    }

    const solicitud = await Recuperacion.findOne({ where: { idRecuperacion: id } });
    if (!solicitud) {
      return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }

    solicitud.estado = estado;
    await solicitud.save();

    return res.json({ mensaje: "Estado actualizado", solicitud });
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al actualizar estado", error: error.message });
  }
};

// DELETE /api/recuperaciones/:id - Cancelar solicitud
const eliminarSolicitud = async (req, res) => {
  try {
    const { id } = req.params;
    const solicitud = await Recuperacion.findOne({ where: { idRecuperacion: id } });

    if (!solicitud) {
      return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }

    await solicitud.destroy();
    return res.json({ mensaje: "Solicitud cancelada correctamente" });
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al cancelar la solicitud", error: error.message });
  }
};

// POST /api/recuperaciones/restablecer - Verificar token y cambiar contraseña
const restablecerPassword = async (req, res) => {
  try {
    const { idRecuperacion, token, nuevaPassword } = req.body;

    if (!idRecuperacion || !token || !nuevaPassword) {
      return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
    }

    const solicitud = await Recuperacion.findOne({ where: { idRecuperacion } });
    if (!solicitud) {
      return res.status(404).json({ mensaje: "Solicitud no encontrada" });
    }

    if (solicitud.estado !== "pendiente") {
      return res.status(400).json({ mensaje: "Este token ya fue utilizado o no es válido" });
    }

    if (new Date() > new Date(solicitud.fechaExpiracion)) {
      solicitud.estado = "vencida";
      await solicitud.save();
      return res.status(400).json({ mensaje: "El token ha expirado" });
    }

    const tokenValido = await bcrypt.compare(token, solicitud.codigo);
    if (!tokenValido) {
      return res.status(400).json({ mensaje: "Token incorrecto" });
    }

    const usuario = await Usuario.findOne({ where: { idUsuario: solicitud.idUsuario } });
    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    const passwordHash = await bcrypt.hash(nuevaPassword, 10);
    usuario["contraseña"] = passwordHash;
    await usuario.save();

    solicitud.estado = "utilizada";
    await solicitud.save();

    return res.json({ mensaje: "Contraseña restablecida correctamente" });
  } catch (error) {
    return res.status(500).json({ mensaje: "Error al restablecer la contraseña", error: error.message });
  }
};

module.exports = {
  crearSolicitud,
  obtenerSolicitudes,
  obtenerSolicitudPorId,
  actualizarEstado,
  eliminarSolicitud,
  restablecerPassword
};