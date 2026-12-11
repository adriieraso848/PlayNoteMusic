const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
    process.env.TIDB_DATABASE,
    process.env.TIDB_USER,
    process.env.TIDB_PASSWORD,
    {
        host: process.env.TIDB_HOST,
        port: Number(process.env.TIDB_PORT),
        dialect: "mysql",
        dialectOptions: {
            ssl: {}
        },
        logging: false
    }
);

module.exports = { sequelize };