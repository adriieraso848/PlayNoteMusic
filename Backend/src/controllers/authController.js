
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/usuarioModel");
require("dotenv").config();

class AuthController {

    // Registrar usuario
    registrarse = async (req, res) => {

        let { nombre, apellido, email, contraseña } = req.body;

        if (!nombre || !apellido || !email || !contraseña) {
            return res.status(400).json({
                mensaje: "Todos los campos son obligatorios"
            });
        }

        const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!correoValido.test(email)) {
            return res.status(400).json({
                mensaje: "El correo no es válido"
            });
        }

        if (contraseña.length < 8) {
            return res.status(400).json({
                mensaje: "La contraseña debe tener mínimo 8 caracteres"
            });
        }

        let usuarioExistente = await Usuario.findOne({
            where: { email: email }
        });

        if (usuarioExistente) {
            return res.status(400).json({
                mensaje: "El correo ya está registrado"
            });
        }

        let passwordEncriptada = await bcrypt.hash(contraseña, 10);

        let nuevoUsuario = await Usuario.create({
            nombre: nombre,
            apellido: apellido,
            email: email,
            contrasena: passwordEncriptada,
            fechaRegistro: new Date(),
            estadoCuenta: "Activo",
            idRol: 1
        });

        return res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            usuario: {
                idUsuario: nuevoUsuario.idUsuario,
                nombre: nuevoUsuario.nombre,
                apellido: nuevoUsuario.apellido,
                email: nuevoUsuario.email,
                idRol: nuevoUsuario.idRol
            }
        });
    };


    // Iniciar sesión
    iniciarSesion = async (req, res) => {

        let { email, contraseña } = req.body;

        if (!email || !contraseña) {
            return res.status(400).json({
                mensaje: "El correo y la contraseña son obligatorios"
            });
        }

        let usuario = await Usuario.findOne({
            where: { email: email }
        });

        if (!usuario) {
            return res.status(401).json({
                mensaje: "Correo o contraseña incorrectos"
            });
        }

        if (usuario.estadoCuenta !== "Activo") {
            return res.status(403).json({
                mensaje: "La cuenta está inactiva"
            });
        }

        let passwordValida = await bcrypt.compare(
            contraseña,
            usuario.contrasena
        );

        if (!passwordValida) {
            return res.status(401).json({
                mensaje: "Correo o contraseña incorrectos"
            });
        }

        let token = jwt.sign(
            {
                idUsuario: usuario.idUsuario,
                email: usuario.email,
                idRol: usuario.idRol
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );

        return res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            token: token,
            usuario: {
                idUsuario: usuario.idUsuario,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email,
                idRol: usuario.idRol
            }
        });
    };

}

module.exports = new AuthController();
