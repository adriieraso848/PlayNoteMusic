const Perfil = require('../models/perfilModel')
const Usuario = require('../models/usuarioModel')

const crearPerfil = async (req, res) => {
    let { telefono, foto, descripcion } = req.body
    let idUsuario = req.usuario.id
    let usuario = await Usuario.findByPk(idUsuario)
    if (!usuario) {
        return res.json({ mensaje: 'El usuario no existe' })
    }
    let existe = await Perfil.findOne({ where: { idUsuario: idUsuario } })
    if (existe) {
        return res.json({ mensaje: 'Este usuario ya tiene un perfil' })
    }
    let perfil = await Perfil.create({ idUsuario, telefono, foto, descripcion })
    res.json({ mensaje: 'Perfil creado correctamente', respuesta: perfil })
}

const obtenerPerfiles = async (req, res) => {
    let perfiles
    if (req.usuario.idRol === 1) {
        perfiles = await Perfil.findAll()
    } else {
        perfiles = await Perfil.findAll({ where: { idUsuario: req.usuario.id } })
    }
    res.json({ mensaje: 'Lista de perfiles', respuesta: perfiles })
}

const obtenerPerfilPorId = async (req, res) => {
    let perfil = await Perfil.findByPk(req.params.id)
    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }
    if (perfil.idUsuario !== req.usuario.id && req.usuario.idRol !== 1) {
        return res.json({ mensaje: 'No puedes ver perfiles ajenos' })
    }
    res.json({ mensaje: 'Perfil encontrado', respuesta: perfil })
}

const actualizarPerfil = async (req, res) => {
    let perfil = await Perfil.findByPk(req.params.id)
    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }
    if (perfil.idUsuario !== req.usuario.id) {
        return res.json({ mensaje: 'No puedes modificar perfiles ajenos' })
    }
    let { telefono, foto, descripcion } = req.body
    await perfil.update({ telefono, foto, descripcion })
    res.json({ mensaje: 'Perfil actualizado correctamente', respuesta: perfil })
}

const eliminarPerfil = async (req, res) => {
    let perfil = await Perfil.findByPk(req.params.id)
    if (!perfil) {
        return res.json({ mensaje: 'Perfil no encontrado' })
    }
    if (perfil.idUsuario !== req.usuario.id && req.usuario.idRol !== 1) {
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