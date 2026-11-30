'use strict';

const fs = require('fs/promises');
const { generar_xls } = require('./generar_xls.service');
const { generar_pdf } = require('./generar_pdf.service');
const CARACTERES_INVALIDOS = /[\/\\?%*:|"<>\x00-\x1f]/g;
const LARGO_MAXIMO_NOMBRE = 150;

function sanitizar_nombre_descarga(nombre_descarga) {
    if (typeof nombre_descarga !== 'string') {
        return null;
    }
    const limpio = nombre_descarga
        .trim()
        .replace(CARACTERES_INVALIDOS, '_')
        .replace(/\.+$/, '')
        .slice(0, LARGO_MAXIMO_NOMBRE)
        .trim();

    return limpio || null;
}

async function exportar_formato(id_formato, tipo_salida, datos, nombre_descarga) {
    const tipo = String(tipo_salida || '').trim().toLowerCase();
    if (!['xlsx', 'pdf'].includes(tipo)) {
        throw new Error('El tipo de salida debe ser xlsx o pdf.');
    }
    const nombre_descarga_saneado = sanitizar_nombre_descarga(nombre_descarga);

    const archivo_excel = await generar_xls(id_formato, datos);
    if (
        !archivo_excel ||
        typeof archivo_excel.ruta_archivo !== 'string' ||
        !archivo_excel.ruta_archivo.trim()
    ) {
        throw new Error('El servicio de Excel no devolvió una ruta de archivo válida.' );
    }
    if (tipo === 'xlsx') {
        return {
            ...archivo_excel,
            tipo_salida: 'xlsx',
            nombre_descarga: `${nombre_descarga_saneado || archivo_excel.nombre_archivo.replace(/\.xlsx$/i, '')}.xlsx`,
            archivos_temporales: [
                archivo_excel.ruta_archivo,
            ],
        };
    }
    try {
        const archivo_pdf = await generar_pdf(archivo_excel.ruta_archivo);
        if (
            !archivo_pdf ||
            typeof archivo_pdf.ruta_archivo !== 'string' ||
            !archivo_pdf.ruta_archivo.trim()
        ) {
            throw new Error('El servicio de PDF no devolvió una ruta de archivo válida.');
        }

        return {
            ...archivo_pdf,
            formato: archivo_excel.formato,
            consultas: archivo_excel.consultas,
            hojas: archivo_excel.hojas,
            tipo_salida: 'pdf',
            nombre_descarga: `${nombre_descarga_saneado || archivo_pdf.nombre_archivo.replace(/\.pdf$/i, '')}.pdf`,
            archivos_temporales: [
                archivo_pdf.ruta_archivo,
                archivo_excel.ruta_archivo,
            ],
        };

    } catch (error) {
        try {
            await fs.unlink(archivo_excel.ruta_archivo);
        } catch (error_limpieza) {
            if (error_limpieza.code !== 'ENOENT') {
                console.error('[Limpieza de Excel temporal]', error_limpieza.message);
            }
        }
        throw error;
    }
}

module.exports = { exportar_formato };