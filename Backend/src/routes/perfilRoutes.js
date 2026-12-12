const express = require('express')
const router = express.Router()
const { crearPerfil, obtenerPerfiles, obtenerPerfilPorId, actualizarPerfil, eliminarPerfil } = require('../controllers/perfilController')
const verificarToken = require('../middlewares/verificarToken')

router.use(verificarToken)

router.post('/', crearPerfil)
router.get('/', obtenerPerfiles)
router.get('/:id', obtenerPerfilPorId)
router.put('/:id', actualizarPerfil)
router.delete('/:id', eliminarPerfil)

module.exports = router