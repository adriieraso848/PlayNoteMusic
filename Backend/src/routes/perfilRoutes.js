
const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const Usuario = require('../models/usuarioModel')

const {
    crearPerfil,
    obtenerPerfiles,
    obtenerPerfilPorId,
    actualizarPerfil,
    eliminarPerfil
} = require('../controllers/perfilController')

require('dotenv').config()

// VERIFICAR TOKEN
function verificarToken(req, res, next) {

    let token = req.headers.authorization

    if (!token) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        })
    }

    let tokenSeparado = token.split(' ')[1]

    if (!tokenSeparado) {
        return res.status(401).json({
            mensaje: 'Token no válido'
        })
    }

    jwt.verify(tokenSeparado, process.env.JWT_SECRET, async (error, datos) => {

        if (error) {
            return res.status(401).json({
                mensaje: 'Token inválido'
            })
        }

        let usuario = await Usuario.findByPk(datos.idUsuario)

        if (!usuario || usuario.estadoCuenta !== 'Activo') {
            return res.status(403).json({
                mensaje: 'Usuario no autorizado'
            })
        }

        req.usuario = datos
        next()
    })
}

router.post('/', verificarToken, crearPerfil)
router.get('/', verificarToken, obtenerPerfiles)
router.get('/:id', verificarToken, obtenerPerfilPorId)
router.put('/:id', verificarToken, actualizarPerfil)
router.delete('/:id', verificarToken, eliminarPerfil)

module.exports = router
