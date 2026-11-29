const fs = require('fs/promises');
const EstadisticasService = require('../services/estadisticas.service');
const { generar_reporte_estadisticas } = require('../services/estadisticas/generar_reporte_estadisticas.service');
const { generar_pdf } = require('../services/documentos/generar_pdf.service');

function obtener_filtros(req) {
    const { fecha_inicial, fecha_final, prestador, limite } = req.query;
    return { fecha_inicial, fecha_final, prestador, limite };
}

function manejar(metodo, mensaje_error) {
    return async (req, res) => {
        try {
            const resultado = await EstadisticasService[metodo](obtener_filtros(req));
            res.status(200).json({ success: true, data: resultado });
        } catch (error) {
            console.error(mensaje_error, error);
            res.status(500).json({ success: false, error: mensaje_error });
        }
    };
}

const CARACTERES_INVALIDOS = /[\/\\?%*:|"<>\x00-\x1f]/g;

function sanitizar_nombre_descarga(nombre_descarga) {
    if (typeof nombre_descarga !== 'string') return null;
    const limpio = nombre_descarga
        .trim()
        .replace(CARACTERES_INVALIDOS, '_')
        .replace(/\.+$/, '')
        .slice(0, 150)
        .trim();
    return limpio || null;
}

async function exportar_estadisticas(req, res) {
    const rutas_temporales = [];

    try {
        const { fecha_inicial, fecha_final, limite, tipo_salida, nombre_archivo } = req.query || {};

        const tipo = String(tipo_salida || '').trim().toLowerCase();
        if (!['xlsx', 'pdf'].includes(tipo)) {
            return res.status(400).json({
                success: false,
                error: 'El tipo de salida debe ser xlsx o pdf.',
            });
        }
        if (!fecha_inicial || !fecha_final) {
            return res.status(400).json({
                success: false,
                error: 'Debe indicar la fecha inicial y la fecha final.',
            });
        }

        const filtros = { fecha_inicial, fecha_final, limite };

        const [
            por_modulo,
            por_medico,
            primera_subsecuente,
            tendencia,
            diagnosticos,
            medicamentos,
            metodos,
            bucal,
            detecciones,
        ] = await Promise.all([
            EstadisticasService.consultas_por_modulo(filtros),
            EstadisticasService.consultas_por_medico(filtros),
            EstadisticasService.primera_vez_subsecuente(filtros),
            EstadisticasService.tendencia_mensual(filtros),
            EstadisticasService.diagnosticos_frecuentes(filtros),
            EstadisticasService.medicamentos_mas_usados(filtros),
            EstadisticasService.metodos_anticonceptivos(filtros),
            EstadisticasService.salud_bucal(filtros),
            EstadisticasService.detecciones(filtros),
        ]);

        const archivo_xlsx = await generar_reporte_estadisticas({
            fecha_inicial,
            fecha_final,
            por_modulo,
            por_medico,
            primera_subsecuente,
            tendencia,
            diagnosticos,
            medicamentos,
            metodos,
            bucal,
            detecciones,
        });

        rutas_temporales.push(archivo_xlsx.ruta_archivo);

        let ruta_descarga = archivo_xlsx.ruta_archivo;
        let nombre_base = archivo_xlsx.nombre_archivo.replace(/\.xlsx$/i, '');

        if (tipo === 'pdf') {
            const archivo_pdf = await generar_pdf(archivo_xlsx.ruta_archivo);
            rutas_temporales.push(archivo_pdf.ruta_archivo);
            ruta_descarga = archivo_pdf.ruta_archivo;
            nombre_base = archivo_pdf.nombre_archivo.replace(/\.pdf$/i, '');
        }

        const nombre_saneado = sanitizar_nombre_descarga(nombre_archivo);
        const nombre_descarga = `${nombre_saneado || nombre_base}.${tipo}`;

        return res.download(ruta_descarga, nombre_descarga, async (error) => {
            const resultados = await Promise.allSettled(
                rutas_temporales.map((ruta) => fs.unlink(ruta))
            );
            resultados.forEach((resultado) => {
                if (resultado.status === 'rejected' && resultado.reason.code !== 'ENOENT') {
                    console.error(
                        '[Limpieza de archivos temporales - Estadísticas]',
                        resultado.reason.message
                    );
                }
            });
            if (error) {
                console.error('[Descarga de Estadísticas]', error.message);
                if (!res.headersSent) {
                    return res.status(500).json({
                        success: false,
                        error: 'No fue posible entregar el reporte.',
                    });
                }
                if (!res.destroyed) res.destroy(error);
            }
        });
    } catch (error) {
        console.error('[ExportarEstadisticas]', error.message);
        await Promise.allSettled(rutas_temporales.map((ruta) => fs.unlink(ruta)));
        if (res.headersSent) return res.destroy();
        return res.status(400).json({ success: false, error: error.message });
    }
}

class EstadisticasController {
    static consultas_por_modulo = manejar('consultas_por_modulo', 'Error al obtener consultas por módulo');
    static consultas_por_medico = manejar('consultas_por_medico', 'Error al obtener consultas por médico');
    static primera_vez_subsecuente = manejar('primera_vez_subsecuente', 'Error al obtener primera vez vs subsecuente');
    static tendencia_mensual = manejar('tendencia_mensual', 'Error al obtener la tendencia mensual');
    static diagnosticos_frecuentes = manejar('diagnosticos_frecuentes', 'Error al obtener los diagnósticos frecuentes');
    static medicamentos_mas_usados = manejar('medicamentos_mas_usados', 'Error al obtener los medicamentos más usados');
    static metodos_anticonceptivos = manejar('metodos_anticonceptivos', 'Error al obtener los métodos anticonceptivos');
    static salud_bucal = manejar('salud_bucal', 'Error al obtener las estadísticas de salud bucal');
    static detecciones = manejar('detecciones', 'Error al obtener las estadísticas de detecciones');
    static exportar_estadisticas = exportar_estadisticas;
}

module.exports = EstadisticasController;