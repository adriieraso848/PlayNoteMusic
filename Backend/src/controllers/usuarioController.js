
let usuarios = require("../models/usuariosModels");
let roles = require("../models/rolesModels");


class UsuarioController {

    // LISTAR TODOS LOS USUARIOS

    lista = async (req, res) => {

        let respuesta = await usuarios.findAll();

        for (let i = 0; i < respuesta.length; i++) {

            respuesta[i].contraseña = undefined;

        }
        return res.status(200).json({
            respuesta: respuesta
        });

    }


    // BUSCAR USUARIO POR ID

    buscarId = async (req, res) => {

        let { id } = req.params;

        let busca = await usuarios.findByPk(id);

        if (busca) {

            busca.contraseña = undefined;

            return res.status(200).json({
                respuesta: busca
            });

        }

        else {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

    }


    // ACTUALIZAR USUARIO

    actualizar = async (req, res) => {

        let { id } = req.params;

        let {
            nombre,
            apellido,
            email,
            idRol
        } = req.body;

        let busca = await usuarios.findByPk(id);

        if (busca) {

            let buscaRol = await roles.findByPk(idRol);

            if (buscaRol) {

                await busca.update({

                    nombre,
                    apellido,
                    email,
                    idRol

                });

                busca.contraseña = undefined;

                return res.status(200).json({

                    mensaje: "Usuario actualizado correctamente",
                    registro: busca

                });

            }

            else {

                return res.status(404).json({
                    mensaje: "Rol no encontrado"
                });

            }

        }

        else {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

    }


    // DESACTIVAR USUARIO

    eliminar = async (req, res) => {

        let { id } = req.params;

        let busca = await usuarios.findByPk(id);


        if (busca) {

            await busca.update({

                estadoCuenta: "Inactivo"

            });

            return res.status(200).json({

                mensaje: "Usuario desactivado correctamente"

            });

        }

        else {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

    }

}


module.exports = UsuarioController;
