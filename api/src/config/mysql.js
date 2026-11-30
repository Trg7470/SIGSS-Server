const mysql = require('mysql2/promise');
require('dotenv').config();

function construirPool(password) {
    return mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT,
        user: process.env.MYSQL_USER,
        password,
        database: process.env.MYSQL_DATABASE,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });
}

const contrasenasCandidatas = [
    process.env.MYSQL_PASSWORD,
    process.env.MYSQL_PASSWORD_ALT
].filter(password => password !== undefined);

let poolActivo = construirPool(contrasenasCandidatas[0]);
const mysqlPool = new Proxy({}, {
    get(_objetivo, propiedad) {
        const valor = poolActivo[propiedad];
        return typeof valor === 'function' ? valor.bind(poolActivo) : valor;
    }
});

async function connectMySQL() {

    let ultimoError = null;

    for (const password of contrasenasCandidatas) {

        const intento = construirPool(password);

        try {
            const connection = await intento.getConnection();
            connection.release();

            poolActivo = intento;
            console.log('Conexión exitosa a MYSQL');
            return;

        } catch (error) {
            ultimoError = error;
            if (error.code !== 'ER_ACCESS_DENIED_ERROR') {
                break;
            }
        }
    }

    console.error('Error al conectar con MYSQL: ', ultimoError && ultimoError.message);
    throw ultimoError;
}

module.exports = { mysqlPool, connectMySQL };