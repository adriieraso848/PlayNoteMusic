
const Recuperacion = require('../models/recuperacionModel');
const usuarios = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const crypto = require('crypto');

// CONEXION CON GMAIL
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: (process.env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '')
    }
});

class RecuperacionController {

    // ENVIAR CODIGO AL CORREO
    crearSolicitud = async (req, res) => {
        let correo = (req.body.correo || req.body.email || '').trim().toLowerCase();
        if (!correo) {
            return res.status(400).json({
                mensaje: 'El correo es obligatorio'
            });
        }

        let buscaUsuario = await usuarios.findOne({
            where: { email: correo }
        });

        if (!buscaUsuario) {
            return res.status(404).json({
                mensaje: 'El correo no corresponde a ninguna cuenta'
            });
        }

        // CANCELAR CODIGOS ANTERIORES
        await Recuperacion.update(
            { estado: 'cancelada' },
            {
                where: {
                    idUsuario: buscaUsuario.idUsuario,
                    estado: 'pendiente'
                }
            }
        );

        // GENERAR CODIGO DE SEIS DIGITOS
        let codigo = String(crypto.randomInt(100000, 1000000));

        // CIFRAR EL CODIGO
        let codigoCifrado = await bcrypt.hash(codigo, 10);

        // FECHA DE VENCIMIENTO: 15 MINUTOS
        let fechaExpiracion = new Date(Date.now() + 15 * 60 * 1000);

        // GUARDAR SOLICITUD
        let solicitud = await Recuperacion.create({
            idUsuario: buscaUsuario.idUsuario,
            codigo: codigoCifrado,
            fechaExpiracion: fechaExpiracion,
            estado: 'pendiente'
        });

        // ENVIAR CORREO
        try {
            await transporter.sendMail({
                from: '"PlayNoteMusic" <' + process.env.GMAIL_USER + '>',
                to: buscaUsuario.email,
                subject: 'Código de recuperación - PlayNoteMusic',
                text: 'Tu código de recuperación es: ' + codigo +
                    '. Este código vence en 15 minutos.',

                html: `
                    <div style="font-family: Arial; padding: 25px; background: #F6F8FB;">
                        <div style="max-width: 500px; margin: auto; background: white; padding: 30px; border-radius: 15px;">
                            <h2 style="color: #16324F;">PlayNoteMusic</h2>
                            <p>Recibimos una solicitud para restablecer tu contraseña.</p>
                            <p>Tu código de verificación es:</p>
                            <h1 style="color: #2F80ED; letter-spacing: 8px;">${codigo}</h1>
                            <p>Este código tiene una validez de 15 minutos.</p>
                            <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
                        </div>
                    </div>
                `
            });
        } catch (error) {
            console.log('Error al enviar correo:', error.message);
            await Recuperacion.destroy({
                where: { idRecuperacion: solicitud.idRecuperacion }
            });

            return res.status(500).json({
                mensaje: 'No se pudo enviar el correo. Revisa la configuración de Gmail.'
            });
        }

        return res.status(201).json({
            mensaje: 'El código fue enviado correctamente a tu correo.',
            idRecuperacion: solicitud.idRecuperacion
        });

    };

    // CONSULTAR SOLICITUDES
    lista = async (req, res) => {
        let respuesta = await Recuperacion.findAll({
            attributes: { exclude: ['codigo'] }
        });
        return res.status(200).json({
            respuesta: respuesta
        });

    };

    // BUSCAR SOLICITUD POR ID
    buscarId = async (req, res) => {
        let { id } = req.params;
        let busca = await Recuperacion.findByPk(id, {
            attributes: { exclude: ['codigo'] }
        });

        if (!busca) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        return res.status(200).json({
            respuesta: busca
        });

    };

    // ACTUALIZAR ESTADO
    actualizar = async (req, res) => {
        let { id } = req.params;
        let { estado } = req.body;
        let busca = await Recuperacion.findByPk(id);
        if (!busca) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        let respuesta = await Recuperacion.update(
            { estado: estado },
            { where: { idRecuperacion: id } }
        );

        return res.status(200).json({
            mensaje: 'Estado actualizado correctamente',
            respuesta: respuesta
        });

    };


    // ELIMINAR SOLICITUD
    eliminar = async (req, res) => {
        let { id } = req.params;
        let busca = await Recuperacion.findByPk(id);
        if (!busca) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        let respuesta = await Recuperacion.destroy({
            where: { idRecuperacion: id }
        });

        return res.status(200).json({
            mensaje: 'Solicitud eliminada correctamente',
            respuesta: respuesta
        });

    };


    // RESTABLECER CONTRASEÑA
    restablecerPassword = async (req, res) => {
        let { idRecuperacion, codigo, nuevaPassword } = req.body;
        if (!idRecuperacion || !codigo || !nuevaPassword) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (nuevaPassword.length < 8) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener mínimo 8 caracteres'
            });
        }

        let buscaSolicitud = await Recuperacion.findByPk(idRecuperacion);
        if (!buscaSolicitud) {
            return res.status(404).json({
                mensaje: 'Solicitud no encontrada'
            });
        }

        if (buscaSolicitud.estado !== 'pendiente') {
            return res.status(400).json({
                mensaje: 'Este código ya fue utilizado o no es válido'
            });
        }

        // COMPROBAR VENCIMIENTO
        if (new Date(buscaSolicitud.fechaExpiracion).getTime() < Date.now()) {
            await buscaSolicitud.update({
                estado: 'vencida'
            });
            return res.status(400).json({
                mensaje: 'El código ha vencido. Solicita uno nuevo.'
            });

        }

        // COMPROBAR CODIGO
        let codigoValido = await bcrypt.compare(
            String(codigo),
            buscaSolicitud.codigo
        );
        if (!codigoValido) {
            return res.status(400).json({
                mensaje: 'El código de verificación es incorrecto'
            });
        }

        let buscaUsuario = await usuarios.findByPk(buscaSolicitud.idUsuario);
        if (!buscaUsuario) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        // CIFRAR NUEVA CONTRASEÑA
        let passwordEncriptada = await bcrypt.hash(nuevaPassword, 10);
        await buscaUsuario.update({
            contrasena: passwordEncriptada
        });

        // MARCAR CODIGO COMO UTILIZADO
        await buscaSolicitud.update({
            estado: 'utilizada'
        });

        return res.status(200).json({
            mensaje: 'Contraseña restablecida correctamente'
        });
    };

}

module.exports = RecuperacionController;
