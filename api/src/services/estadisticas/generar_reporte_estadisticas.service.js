'use strict';

const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');
const RUTAS = require('../../config/rutas');

let excelizePromise = null;

/** Inicializa (una sola vez) el módulo WASM de excelize-wasm. */
function obtener_excelize() {
    if (!excelizePromise) {
        const { init } = require('excelize-wasm');
        const ruta_wasm = path.join(
            path.dirname(require.resolve('excelize-wasm/package.json')),
            'excelize.wasm.gz'
        );
        excelizePromise = init(ruta_wasm);
    }
    return excelizePromise;
}

/** excelize-wasm regresa { error: "..." } en vez de lanzar excepciones. */
function verificar(resultado, mensaje) {
    if (resultado && resultado.error) {
        throw new Error(`${mensaje}: ${resultado.error}`);
    }
    return resultado;
}

const COLOR_INSTITUCIONAL = '104787';
const COLOR_ENCABEZADO_TABLA = 'D9E6F2';

const ETIQUETAS_METODOS = {
    oral: 'Oral',
    inyectable_mensual: 'Inyectable mensual',
    inyectable_bimestral: 'Inyectable bimestral',
    inyectable_trimestral: 'Inyectable trimestral',
    parche_dermico: 'Parche dérmico',
    diu: 'DIU',
    diu_medicado: 'DIU medicado',
    quirurgico: 'Quirúrgico',
    preservativo: 'Preservativo',
    preservativo_femenino: 'Preservativo femenino',
    otro_metodo: 'Otro método',
    anticoncepcion_emergencia: 'Anticoncepción de emergencia',
};

const ETIQUETAS_DETECCIONES = {
    violencia_sexual: 'Violencia sexual',
    violencia_mujeres: 'Violencia contra mujeres 15+',
    ansiedad: 'Ansiedad',
    depresion: 'Depresión',
    sindrome_turner: 'Síndrome de Turner',
    hiperplasia_prostatica: 'Hiperplasia prostática',
    cacu_realizadas: 'CaCu realizadas',
    cacu_positivas: 'CaCu positivas',
    probable_tb: 'Probable TB',
    riesgo_osteoporosis: 'Riesgo de osteoporosis',
};

/**
 * Convierte los 9 resultados de EstadisticasService en bloques de
 * categoría/valor, en el mismo orden que se ven en la pantalla.
 */
function armar_bloques(datos) {
    return [
        {
            titulo: 'Consultas por módulo',
            columnas: ['Módulo', 'Total'],
            filas: (datos.por_modulo || []).map((r) => [r.modulo, Number(r.total) || 0]),
            tipo_grafica: 'Doughnut',
        },
        {
            titulo: 'Consultas por médico',
            columnas: ['Médico', 'Total'],
            filas: (datos.por_medico || []).map((r) => [r.medico, Number(r.total_consultas) || 0]),
            tipo_grafica: 'Bar',
        },
        {
            titulo: 'Primera vez / Subsecuente',
            columnas: ['Tipo', 'Total'],
            filas: [
                ['Primera vez', Number(datos.primera_subsecuente?.primera_vez) || 0],
                ['Subsecuente', Number(datos.primera_subsecuente?.subsecuente) || 0],
            ],
            tipo_grafica: 'Doughnut',
        },
        {
            titulo: 'Tendencia mensual',
            columnas: ['Mes', 'Total'],
            filas: (datos.tendencia || []).map((r) => [r.mes, Number(r.total) || 0]),
            tipo_grafica: 'Line',
        },
        {
            titulo: 'Diagnósticos más frecuentes',
            columnas: ['Diagnóstico', 'Total'],
            filas: (datos.diagnosticos || []).map((r) => [
                r.cie10 ? `${r.diagnostico} (${r.cie10})` : r.diagnostico,
                Number(r.total) || 0,
            ]),
            tipo_grafica: 'Bar',
        },
        {
            titulo: 'Medicamentos más usados',
            columnas: ['Medicamento', 'Total'],
            filas: (datos.medicamentos || []).map((r) => [r.medicamento, Number(r.total) || 0]),
            tipo_grafica: 'Bar',
        },
        {
            titulo: 'Métodos anticonceptivos',
            columnas: ['Método', 'Total'],
            filas: Object.keys(ETIQUETAS_METODOS).map((clave) => [
                ETIQUETAS_METODOS[clave],
                Number(datos.metodos?.[clave]) || 0,
            ]),
            tipo_grafica: 'Bar',
        },
        {
            titulo: 'Salud bucal',
            columnas: ['Rubro', 'Total'],
            filas: [
                ['Preventivas', Number(datos.bucal?.preventivas) || 0],
                ['Curativas', Number(datos.bucal?.curativas) || 0],
                ['Tratamientos terminados', Number(datos.bucal?.tratamientos_terminados) || 0],
                ['Radiografías', Number(datos.bucal?.radiografias) || 0],
            ],
            tipo_grafica: 'Col',
        },
        {
            titulo: 'Detecciones',
            columnas: ['Detección', 'Total'],
            filas: Object.keys(ETIQUETAS_DETECCIONES).map((clave) => [
                ETIQUETAS_DETECCIONES[clave],
                Number(datos.detecciones?.[clave]) || 0,
            ]),
            tipo_grafica: 'Bar',
        },
    ];
}

/** Escribe un bloque (título + tabla + gráfica) y regresa la fila siguiente. */
function escribir_bloque(excelize, f, hoja, fila_inicio, bloque, estilos) {
    const { titulo, columnas, filas, tipo_grafica } = bloque;

    verificar(f.SetCellValue(hoja, `A${fila_inicio}`, titulo), `Título de "${titulo}"`);
    verificar(f.MergeCell(hoja, `A${fila_inicio}`, `C${fila_inicio}`), `Combinar título de "${titulo}"`);
    verificar(
        f.SetCellStyle(hoja, `A${fila_inicio}`, `C${fila_inicio}`, estilos.titulo),
        `Estilo de título de "${titulo}"`
    );

    const fila_encabezado = fila_inicio + 1;
    verificar(f.SetSheetRow(hoja, `A${fila_encabezado}`, columnas), `Encabezados de "${titulo}"`);
    verificar(
        f.SetCellStyle(hoja, `A${fila_encabezado}`, `B${fila_encabezado}`, estilos.encabezado_tabla),
        `Estilo de encabezados de "${titulo}"`
    );

    const fila_datos_inicio = fila_encabezado + 1;
    const filas_seguras = filas.length ? filas : [['Sin datos', 0]];
    filas_seguras.forEach((fila, indice) => {
        verificar(
            f.SetSheetRow(hoja, `A${fila_datos_inicio + indice}`, fila),
            `Fila ${indice + 1} de "${titulo}"`
        );
    });
    const fila_datos_fin = fila_datos_inicio + filas_seguras.length - 1;

    verificar(
        f.AddChart(hoja, `E${fila_inicio}`, {
            Type: excelize[tipo_grafica],
            Series: [
                {
                    Name: `${hoja}!$B$${fila_encabezado}`,
                    Categories: `${hoja}!$A$${fila_datos_inicio}:$A$${fila_datos_fin}`,
                    Values: `${hoja}!$B$${fila_datos_inicio}:$B$${fila_datos_fin}`,
                },
            ],
            Title: { Paragraph: [{ Text: titulo }] },
            Legend: { Position: 'bottom' },
        }),
        `Gráfica de "${titulo}"`
    );

    // Deja espacio suficiente para la tabla o la gráfica (~15 filas), lo que
    // sea más alto, más un margen antes de la siguiente sección.
    const filas_ocupadas = Math.max(filas_seguras.length + 2, 15);
    return fila_inicio + filas_ocupadas + 3;
}

/**
 * Genera el reporte de Estadísticas (XLSX con tablas y gráficas) para el
 * periodo indicado.
 *
 * @param {object} datos - fecha_inicial, fecha_final y los 9 resultados ya
 *   obtenidos de EstadisticasService (por_modulo, por_medico,
 *   primera_subsecuente, tendencia, diagnosticos, medicamentos, metodos,
 *   bucal, detecciones).
 * @returns {Promise<object>} { mensaje, nombre_archivo, ruta_archivo }
 */
async function generar_reporte_estadisticas(datos) {
    const excelize = await obtener_excelize();

    const f = verificar(excelize.NewFile(), 'Crear libro');
    const hoja = 'Estadisticas';
    verificar(f.SetSheetName('Sheet1', hoja), 'Nombrar hoja');

    const { styleID: estilo_titulo } = verificar(
        f.NewStyle({
            font: { bold: true, size: 12, color: '#FFFFFF' },
            fill: { type: 'pattern', pattern: 1, color: [`#${COLOR_INSTITUCIONAL}`] },
            alignment: { horizontal: 'left', vertical: 'center' },
        }),
        'Crear estilo de título'
    );
    const { styleID: estilo_encabezado_tabla } = verificar(
        f.NewStyle({
            font: { bold: true },
            fill: { type: 'pattern', pattern: 1, color: [`#${COLOR_ENCABEZADO_TABLA}`] },
        }),
        'Crear estilo de encabezado de tabla'
    );

    verificar(f.SetCellValue(hoja, 'A1', 'SIGSS - Estadísticas'), 'Encabezado del reporte');
    verificar(
        f.SetCellValue(hoja, 'A2', `Periodo: ${datos.fecha_inicial} a ${datos.fecha_final}`),
        'Periodo del reporte'
    );
    verificar(f.SetColWidth(hoja, 'A', 'A', 30), 'Ancho de columna A');
    verificar(f.SetColWidth(hoja, 'B', 'B', 14), 'Ancho de columna B');

    let fila = 4;
    for (const bloque of armar_bloques(datos)) {
        fila = escribir_bloque(excelize, f, hoja, fila, bloque, {
            titulo: estilo_titulo,
            encabezado_tabla: estilo_encabezado_tabla,
        });
    }

    const { buffer, error } = f.WriteToBuffer();
    if (error) {
        throw new Error(`No fue posible generar el reporte: ${error}`);
    }

    await fs.mkdir(RUTAS.temporales_excel, { recursive: true });
    const nombre_archivo = `estadisticas_${randomUUID()}.xlsx`;
    const ruta_archivo = path.join(RUTAS.temporales_excel, nombre_archivo);
    await fs.writeFile(ruta_archivo, buffer, 'binary');

    return {
        mensaje: 'Reporte de Estadísticas generado correctamente.',
        nombre_archivo,
        ruta_archivo,
    };
}

module.exports = { generar_reporte_estadisticas };