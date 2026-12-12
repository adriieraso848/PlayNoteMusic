const Rol = require("../models/rolModel");
const Usuario = require("../models/usuarioModel");

// POST /api/roles - Crear un rol
const crearRol = async (req, res) => {
    try {
        const { nombreRol, descripcion } = req.body;

        if (!nombreRol || nombreRol.trim() === "") {
            return res.status(400).json({
                mensaje: "El nombre del rol es obligatorio"
            });
        }

        const rolExistente = await Rol.findOne({
            where: { nombreRol: nombreRol.trim() }
        });

        if (rolExistente) {
            return res.status(400).json({
                mensaje: "Este rol ya existe"
            });
        }

        const nuevoRol = await Rol.create({
            nombreRol: nombreRol.trim(),
            descripcion,
            fechaCreacion: new Date()
        });

        return res.status(201).json({
            mensaje: "Rol creado correctamente",
            rol: nuevoRol
        });

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al crear el rol",
            error: error.message
        });
    }
};

// GET /api/roles - Consultar todos los roles
const obtenerRoles = async (req, res) => {
    try {
        const roles = await Rol.findAll();

        return res.json(roles);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al consultar los roles",
            error: error.message
        });
    }
};

// GET /api/roles/:id - Consultar un rol
const obtenerRolPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const rol = await Rol.findByPk(id);

        if (!rol) {
            return res.status(404).json({
                mensaje: "Rol no encontrado"
            });
        }

        return res.json(rol);

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al consultar el rol",
            error: error.message
        });
    }
};

// PUT /api/roles/:id - Actualizar un rol
const actualizarRol = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombreRol, descripcion } = req.body;

        if (!nombreRol || nombreRol.trim() === "") {
            return res.status(400).json({
                mensaje: "El nombre del rol es obligatorio"
            });
        }

        const rol = await Rol.findByPk(id);

        if (!rol) {
            return res.status(404).json({
                mensaje: "Rol no encontrado"
            });
        }

        const rolExistente = await Rol.findOne({
            where: { nombreRol: nombreRol.trim() }
        });

        if (rolExistente && rolExistente.idRol !== rol.idRol) {
            return res.status(400).json({
                mensaje: "Este nombre de rol ya existe"
            });
        }

        rol.nombreRol = nombreRol.trim();
        rol.descripcion = descripcion;

        await rol.save();

        return res.json({
            mensaje: "Rol actualizado correctamente",
            rol
        });

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al actualizar el rol",
            error: error.message
        });
    }
};

// DELETE /api/roles/:id - Eliminar un rol
const eliminarRol = async (req, res) => {
    try {
        const { id } = req.params;

        const rol = await Rol.findByPk(id);

        if (!rol) {
            return res.status(404).json({
                mensaje: "Rol no encontrado"
            });
        }

        const usuariosAsignados = await Usuario.count({
            where: { idRol: id }
        });

        if (usuariosAsignados > 0) {
            return res.status(400).json({
                mensaje: "No se puede eliminar el rol porque tiene usuarios asignados"
            });
        }

        if (rol.nombreRol.toLowerCase() === "administrador") {
            return res.status(400).json({
                mensaje: "No se puede eliminar el rol administrador"
            });
        }

        await rol.destroy();

        return res.json({
            mensaje: "Rol eliminado correctamente"
        });

    } catch (error) {
        return res.status(500).json({
            mensaje: "Error al eliminar el rol",
            error: error.message
        });
    }
};

module.exports = {
    crearRol,
    obtenerRoles,
    obtenerRolPorId,
    actualizarRol,
    eliminarRol
};