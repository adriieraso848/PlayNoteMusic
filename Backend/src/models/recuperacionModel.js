const { DataTypes } = require("sequelize");
const { sequelize } = require("../conexion/db");

const Recuperacion = sequelize.define(
    "Recuperacion",
    {
        idRecuperacion: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        codigo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        fechaExpiracion: {
            type: DataTypes.DATE,
            allowNull: false
        },
        estado: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "pendiente"
        },
        idUsuario: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        tableName: "recuperacionContraseña",
        timestamps: false
    }
);

module.exports = Recuperacion;