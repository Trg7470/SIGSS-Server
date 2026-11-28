const { mysqlPool } = require('../config/mysql');

class Its {
    /**
     * Bloque ITS. A diferencia de los otros 3 sub-bloques de Detecciones,
     * en la tabla ITS los 6 resultados y el grupo poblacional son NOT NULL
     * -- si se va a registrar este bloque, el formulario debe exigir los 6
     * resultados y el grupo poblacional (Tipo_Prueba sí es opcional).
     */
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