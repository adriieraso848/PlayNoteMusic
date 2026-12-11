
let express = require("express");
let router = express.Router();
let jwt = require("jsonwebtoken");

require("dotenv").config();

let usuarios = require("../models/usuariosModels");
let roles = require("../models/rolesModels");

let UsuarioController = require("../controllers/usuarioControllers");

let usuarioController = new UsuarioController();


// VERIFICAR TOKEN Y PERMISOS

function verificarT(req, res, next) {

    let token = req.headers.authorization;


    if (token) {

        let tokensb = token.split(" ")[1];

        jwt.verify(tokensb, process.env.TOKEN_SECRET, async (error, datos) => {

            if (error) {

                return res.status(401).json({
                    mensaje: "Token invalido"
                });

            }

            else {

                let busca = await usuarios.findByPk(datos.idUsuario);

                if (busca) {

                    if (busca.estadoCuenta == "Activo") {

                        let buscaRol = await roles.findByPk(busca.idRol);

                        if (buscaRol) {

                            if (buscaRol.nombreRol == "Administrador") {

                                req.usuarios = datos;

                                next();

                            }

                            else {

                                return res.status(403).json({
                                    mensaje: "No tienes permisos de administrador"
                                });

                            }

                        }

                        else {

                            return res.status(403).json({
                                mensaje: "El usuario no tiene un rol valido"
                            });

                        }

                    }

                    else {

                        return res.status(403).json({
                            mensaje: "La cuenta se encuentra inactiva"
                        });

                    }

                }

                else {

                    return res.status(401).json({
                        mensaje: "Usuario no encontrado"
                    });

                }

            }

        });

    }

    else {

        return res.status(401).json({
            mensaje: "Token no proporcionado"
        });

    }

}


// CONSULTAR TODOS LOS USUARIOS

router.get("/", verificarT, usuarioController.lista);


// BUSCAR USUARIO POR ID

router.get("/:id", verificarT, usuarioController.buscarId);


// ACTUALIZAR USUARIO

router.put("/:id", verificarT, usuarioController.actualizar);


// DESACTIVAR USUARIO

router.delete("/:id", verificarT, usuarioController.eliminar);


module.exports = router;
