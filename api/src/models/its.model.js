const { mysqlPool } = require('../config/mysql');

class Its {
    static async registrar(data, connection = mysqlPool) {
        const [result] = await connection.query(
            `INSERT INTO ITS
                (Cat_Resultados_ITS_Id_Cat_Resultados_VPH,
                 Cat_Resultados_ITS_Id_Cat_Resultados_Chlamydia,
                 Cat_Resultados_ITS_Id_Cat_Resultados_Herpes_Genital,
                 Cat_Resultados_ITS_Id_Cat_Resultados_HepatitisB,
                 Cat_Resultados_ITS_Id_Cat_Resultados_Gonorrea,
                 Cat_Resultados_ITS_Id_Cat_Resultados_B24X,
                 Cat_Resultados_ITS_Id_Cat_Resultados_A539,
                 Cat_Grupos_Its_Id_Cat_Grupos_Its,
                 Tipo_Prueba)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.Cat_Resultados_ITS_Id_Cat_Resultados_VPH,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_Chlamydia,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_Herpes_Genital,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_HepatitisB,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_Gonorrea,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_B24X,
                data.Cat_Resultados_ITS_Id_Cat_Resultados_A539,
                data.Cat_Grupos_Its_Id_Cat_Grupos_Its,
                data.Tipo_Prueba,
            ]
        );
        return { Id_ITS: result.insertId };
    }
}

module.exports = Its;