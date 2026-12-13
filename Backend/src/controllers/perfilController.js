
const Perfil = require('../models/perfilModel')
const Usuario = require('../models/usuarioModel')

// CREAR PERFIL
const crearPerfil = async (req, res) => {

    let { telefono, foto, descripcion } = req.body
    let idUsuario = req.usuario.idUsuario

    let usuario = await Usuario.findByPk(idUsuario)

    if (!usuario) {
        return res.json({ mensaje: 'El usuario no existe' })
    }

    let existe = await Perfil.findOne({ where: { IdUsuario: idUsuario } })

    if (existe) {
        return res.json({ mensaje: 'Este usuario ya tiene un perfil' })
    }

    let perfil = await Perfil.create({
        IdUsuario: idUsuario,
        telefono,
        foto,
        descripcion
    })

    res.json({ mensaje: 'Perfil creado correctamente', respuesta: perfil })
}

// OBTENER PERFILES
const obtenerPerfiles = async (req, res) => {

    let idUsuario = req.usuario.idUsuario
    let idRol = Number(req.usuario.idRol)

    let perfiles

    if (idRol === 3) {
        perfiles = await Perfil.findAll()
    } else {
        perfiles = await Perfil.findAll({
            where: { IdUsuario: idUsuario }
        })
    }

    res.json({ mensaje: 'Lista de perfiles', respuesta: perfiles })
}

// OBTENER PERFIL POR ID
const obtenerPerfilPorId = async (req, res) => {

    let idUsuario = req.usuario.idUsuario
    let idRol = Number(req.usuario.idRol)

    let perfil = await Perfil.findByPk(req.params.id)

    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }

    if (Number(perfil.IdUsuario) !== Number(idUsuario) && idRol !== 3) {
        return res.json({ mensaje: 'No puedes ver perfiles ajenos' })
    }

    res.json({ mensaje: 'Perfil encontrado', respuesta: perfil })
}

// ACTUALIZAR PERFIL
const actualizarPerfil = async (req, res) => {

    let idUsuario = req.usuario.idUsuario

    let perfil = await Perfil.findByPk(req.params.id)

    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }

    if (Number(perfil.IdUsuario) !== Number(idUsuario)) {
        return res.json({ mensaje: 'No puedes modificar perfiles ajenos' })
    }

    let { telefono, foto, descripcion } = req.body

    await perfil.update({ telefono, foto, descripcion })

    res.json({ mensaje: 'Perfil actualizado correctamente', respuesta: perfil })
}

// ELIMINAR PERFIL
const eliminarPerfil = async (req, res) => {

    let idUsuario = req.usuario.idUsuario
    let idRol = Number(req.usuario.idRol)

    let perfil = await Perfil.findByPk(req.params.id)

    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }

    if (Number(perfil.IdUsuario) !== Number(idUsuario) && idRol !== 3) {
        return res.json({ mensaje: 'No puedes eliminar perfiles ajenos' })
    }

    await perfil.destroy()

    res.json({ mensaje: 'Perfil eliminado correctamente' })
}

module.exports = {
    crearPerfil,
    obtenerPerfiles,
    obtenerPerfilPorId,
    actualizarPerfil,
    eliminarPerfil
}
