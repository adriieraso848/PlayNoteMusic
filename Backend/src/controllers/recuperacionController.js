let Recuperacion = require('../models/recuperacionModels')
let usuarios = require('../models/usuariosModels')

class RecuperacionController {
    crearSolicitud = async (req, res) => {
        let email = req.body.email

        if (!email) {
            return res.status(400).json({
                mensaje: "el correo es obligatorio"
            })
        }

        let buscaUsuario = await usuarios.findOne({ where: { email: email } })

        if (!buscaUsuario) {
            return res.status(404).json({
                mensaje: "el correo no corresponde a ninguna cuenta"
            })
        }

        let tokenSimple = buscaUsuario.idUsuario + "-" + buscaUsuario.email
        let fechaExpiracion = "15 minutos"

        let respuesta = await Recuperacion.create({
            idUsuario: buscaUsuario.idUsuario,
            codigo: tokenSimple,
            fechaExpiracion: fechaExpiracion,
            estado: "pendiente"
        })

        return res.status(201).json({
            mensaje: "solicitud de recuperacion creada",
            idRecuperacion: respuesta.idRecuperacion,
            tokenRecuperacion: tokenSimple,
            fechaExpiracion: respuesta.fechaExpiracion,
            respuesta: respuesta
        })
    }

    lista = async (req, res) => {
        let respuesta = await Recuperacion.findAll()

        return res.status(200).json({
            respuesta: respuesta
        })
    }

    buscarId = async (req, res) => {
        let { id } = req.params

        let busca = await Recuperacion.findByPk(id)

        if (!busca) {
            return res.status(404).json({
                mensaje: "solicitud no encontrada"
            })
        }

        return res.status(200).json({
            respuesta: busca
        })
    }

    actualizar = async (req, res) => {
        let { id } = req.params
        let { estado } = req.body

        let busca = await Recuperacion.findByPk(id)

        if (!busca) {
            return res.status(404).json({
                mensaje: "solicitud no encontrada"
            })
        }

        let respuesta = await Recuperacion.update(
            { estado: estado },
            { where: { idRecuperacion: id } }
        )

        return res.status(200).json({
            mensaje: "estado actualizado correctamente",
            respuesta: respuesta
        })
    }

    eliminar = async (req, res) => {
        let { id } = req.params

        let busca = await Recuperacion.findByPk(id)

        if (!busca) {
            return res.status(404).json({
                mensaje: "solicitud no encontrada"
            })
        }

        let respuesta = await Recuperacion.destroy({
            where: { idRecuperacion: id }
        })

        return res.status(200).json({
            mensaje: "solicitud eliminada correctamente",
            respuesta: respuesta
        })
    }

    restablecerPassword = async (req, res) => {
        let { idRecuperacion, token, nuevaPassword } = req.body

        if (!idRecuperacion || !token || !nuevaPassword) {
            return res.status(400).json({
                mensaje: "todos los campos son obligatorios"
            })
        }

        let buscaSolicitud = await Recuperacion.findByPk(idRecuperacion)

        if (!buscaSolicitud) {
            return res.status(404).json({
                mensaje: "solicitud no encontrada"
            })
        }

        if (buscaSolicitud.estado !== "pendiente") {
            return res.status(400).json({
                mensaje: "este token ya fue utilizado o no es valido"
            })
        }

        if (buscaSolicitud.codigo !== token) {
            return res.status(400).json({
                mensaje: "token incorrecto"
            })
        }

        let buscaUsuario = await usuarios.findByPk(buscaSolicitud.idUsuario)

        if (!buscaUsuario) {
            return res.status(404).json({
                mensaje: "usuario no encontrado"
            })
        }

        await usuarios.update(
            { contraseña: nuevaPassword },
            { where: { idUsuario: buscaSolicitud.idUsuario } }
        )

        await Recuperacion.update(
            { estado: "utilizada" },
            { where: { idRecuperacion: idRecuperacion } }
        )

        return res.status(200).json({
            mensaje: "contraseña restablecida correctamente"
        })
    }
}

module.exports = RecuperacionController