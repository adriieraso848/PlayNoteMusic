
const Usuario = require("../models/usuarioModel");
const Rol = require("../models/rolModel");

// Consultar todos los usuarios
const consultarUsuarios = async (req, res) => {

    try {
        const usuarioSesion = await Usuario.findByPk(req.usuario.idUsuario, {
            include: [{ model: Rol, as: "rolUsuario" }]
        });

        if (!usuarioSesion || usuarioSesion.rolUsuario.nombreRol !== "Administrador") {
            return res.status(403).json({
                mensaje: "No tienes permisos"
            });
        }

        const usuarios = await Usuario.findAll({
            attributes: { exclude: ["contraseña"] },
            include: [{
                model: Rol,
                as: "rolUsuario",
                attributes: ["nombreRol"]
            }]
        });

        res.json(usuarios);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al consultar usuarios",
            error: error.message
        });
    }
};


// Consultar usuario por ID
const consultarUsuario = async (req, res) => {

    try {
        const { id } = req.params;

        const usuarioSesion = await Usuario.findByPk(req.usuario.idUsuario, {
            include: [{ model: Rol, as: "rolUsuario" }]
        });

        const usuario = await Usuario.findByPk(id, {
            attributes: { exclude: ["contraseña"] },
            include: [{
                model: Rol,
                as: "rolUsuario",
                attributes: ["nombreRol"]
            }]
        });

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        if (
            !usuarioSesion ||
            (usuarioSesion.rolUsuario.nombreRol !== "Administrador" &&
            usuarioSesion.idUsuario != id)
        ) {
            return res.status(403).json({
                mensaje: "No tienes permisos"
            });
        }

        res.json(usuario);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al consultar usuario",
            error: error.message
        });
    }
};


// Actualizar usuario
const actualizarUsuario = async (req, res) => {

    try {
        const { id } = req.params;
        const { nombre, apellido, email, rol, estadoCuenta } = req.body;

        const usuarioSesion = await Usuario.findByPk(req.usuario.idUsuario, {
            include: [{ model: Rol, as: "rolUsuario" }]
        });

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        if (!usuarioSesion) {
            return res.status(401).json({
                mensaje: "Usuario no autenticado"
            });
        }

        const esAdministrador =
            usuarioSesion.rolUsuario.nombreRol === "Administrador";

        if (!esAdministrador && usuarioSesion.idUsuario != id) {
            return res.status(403).json({
                mensaje: "No tienes permisos para actualizar este usuario"
            });
        }

        const datosActualizar = {};

        if (nombre !== undefined) datosActualizar.nombre = nombre;
        if (apellido !== undefined) datosActualizar.apellido = apellido;
        if (email !== undefined) datosActualizar.email = email;

        if (esAdministrador) {

            if (rol !== undefined) {
                const rolExiste = await Rol.findByPk(rol);

                if (!rolExiste) {
                    return res.status(400).json({
                        mensaje: "El rol no existe"
                    });
                }

                datosActualizar.rol = rol;
            }

            if (estadoCuenta !== undefined) {
                datosActualizar.estadoCuenta = estadoCuenta;
            }
        }

        await usuario.update(datosActualizar);

        const usuarioActualizado = await Usuario.findByPk(id, {
            attributes: { exclude: ["contraseña"] },
            include: [{
                model: Rol,
                as: "rolUsuario",
                attributes: ["nombreRol"]
            }]
        });

        res.json({
            mensaje: "Usuario actualizado correctamente",
            usuario: usuarioActualizado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar usuario",
            error: error.message
        });
    }
};


// Desactivar usuario
const eliminarUsuario = async (req, res) => {

    try {
        const { id } = req.params;

        const usuarioSesion = await Usuario.findByPk(req.usuario.idUsuario, {
            include: [{ model: Rol, as: "rolUsuario" }]
        });

        if (
            !usuarioSesion ||
            usuarioSesion.rolUsuario.nombreRol !== "Administrador"
        ) {
            return res.status(403).json({
                mensaje: "No tienes permisos para desactivar usuarios"
            });
        }

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        await usuario.update({
            estadoCuenta: "inactivo"
        });

        res.json({
            mensaje: "Usuario desactivado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al desactivar usuario",
            error: error.message
        });
    }
};


module.exports = {
    consultarUsuarios,
    consultarUsuario,
    actualizarUsuario,
    eliminarUsuario
};
