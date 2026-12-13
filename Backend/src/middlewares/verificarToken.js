
const jwt = require("jsonwebtoken");
require("dotenv").config();

const verificarToken = (req, res, next) => {

    let token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            mensaje: "Token no proporcionado"
        });
    }

    let tokenSeparado = token.split(" ");

    if (tokenSeparado[0] !== "Bearer" || !tokenSeparado[1]) {
        return res.status(401).json({
            mensaje: "Formato de token incorrecto"
        });
    }

    jwt.verify(tokenSeparado[1], process.env.JWT_SECRET, (error, verificar) => {

        if (error) {
            return res.status(401).json({
                mensaje: "Token inválido o vencido"
            });
        }

        req.usuario = verificar;

        next();
    });
};

module.exports = verificarToken;
