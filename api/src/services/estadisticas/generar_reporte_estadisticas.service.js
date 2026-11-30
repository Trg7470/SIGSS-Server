'use strict';

const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');
const RUTAS = require('../../config/rutas');

const RUTA_RECURSOS = path.join(__dirname, '../../recursos/imagenes');

async function cargar_imagen(nombre) {
    try {
        return await fs.readFile(path.join(RUTA_RECURSOS, nombre));
    } catch (error) {
        return null;
    }
}

function obtener_dimensiones_jpeg(buffer) {
    let indice = 2;
    while (indice < buffer.length - 9) {
        if (buffer[indice] !== 0xff) {
            indice++;
            continue;
        }
        const marcador = buffer[indice + 1];
        if (marcador >= 0xc0 && marcador <= 0xcf && marcador !== 0xc4 && marcador !== 0xc8 && marcador !== 0xcc) {
            return {
                alto: buffer.readUInt16BE(indice + 5),
                ancho: buffer.readUInt16BE(indice + 7),
            };
        }
        const longitud = buffer.readUInt16BE(indice + 2);
        indice += 2 + longitud;
    }
    return null;
}

const ALTO_LOGO_PX = 40;

function calcular_escala_logo(buffer) {
    const dimensiones = obtener_dimensiones_jpeg(buffer);
    if (!dimensiones || !dimensiones.alto) {
        return { ScaleX: 0.25, ScaleY: 0.25 };
    }
    const escala = ALTO_LOGO_PX / dimensiones.alto;
    return { ScaleX: escala, ScaleY: escala };
}

let excelizePromise = null;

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

function verificar(resultado, mensaje) {
    if (resultado && resultado.error) {
        throw new Error(`${mensaje}: ${resultado.error}`);
    }
    return resultado;
}

const COLOR_INSTITUCIONAL = '104787';
const COLOR_BORDE = '9AA7B4';

const MESES_ES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

function parsear_fecha(fecha_iso) {
    const [anio, mes, dia] = fecha_iso.split('-').map(Number);
    return { anio, mes, dia };
}

function formatear_mes_texto(fecha_inicial) {
    const { anio, mes } = parsear_fecha(fecha_inicial);
    const nombre_mes = MESES_ES[mes - 1];
    return `${nombre_mes.charAt(0).toUpperCase()}${nombre_mes.slice(1)} ${anio}`;
}

function formatear_fecha_texto(fecha_inicial, fecha_final) {
    const inicio = parsear_fecha(fecha_inicial);
    const fin = parsear_fecha(fecha_final);
    const nombre_mes = MESES_ES[fin.mes - 1];
    return `Del ${inicio.dia} de ${nombre_mes} al ${fin.dia} de ${nombre_mes}`;
}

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
            filas: (datos.tendencia || []).map((r) => [formatear_mes_texto(r.mes), Number(r.total) || 0]),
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

function generar_nombre_hoja(titulo) {
    return titulo
        .replace(/[\\/:?*\[\]]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 31);
}

function escribir_encabezado(f, hoja, datos, estilo_encabezado_principal, logos) {
    verificar(f.SetCellValue(hoja, 'A1', 'SIGSS - Estadísticas'), 'Encabezado del reporte');
    verificar(f.MergeCell(hoja, 'A1', 'C1'), 'Combinar encabezado principal');
    verificar(
        f.SetCellStyle(hoja, 'A1', 'G1', estilo_encabezado_principal),
        'Estilo de encabezado principal'
    );
    verificar(f.SetRowHeight(hoja, 1, 36), 'Alto de fila del encabezado');
    verificar(
        f.SetCellValue(hoja, 'A2', `Mes: ${formatear_mes_texto(datos.fecha_inicial)}`),
        'Mes del reporte'
    );
    verificar(
        f.SetCellValue(hoja, 'A3', `Fecha: ${formatear_fecha_texto(datos.fecha_inicial, datos.fecha_final)}`),
        'Periodo del reporte'
    );
    verificar(f.SetColWidth(hoja, 'A', 'A', 30), 'Ancho de columna A');
    verificar(f.SetColWidth(hoja, 'B', 'B', 14), 'Ancho de columna B');

    if (logos.sigss) {
        verificar(
            f.AddPictureFromBytes(hoja, 'D1', {
                Extension: '.jpeg',
                File: logos.sigss,
                Format: { ...calcular_escala_logo(logos.sigss), LockAspectRatio: true, OffsetY: 4 },
            }),
            'Logo SIGSS'
        );
    }

    if (logos.ssd) {
        verificar(
            f.AddPictureFromBytes(hoja, 'F1', {
                Extension: '.jpeg',
                File: logos.ssd,
                Format: { ...calcular_escala_logo(logos.ssd), LockAspectRatio: true, OffsetY: 4 },
            }),
            'Logo Servicios de Salud Durango'
        );
    }

    verificar(
        f.SetPageLayout(hoja, { Orientation: 'landscape', FitToWidth: 1, FitToHeight: 0 }),
        'Orientación de la página'
    );
    verificar(
        f.SetSheetProps(hoja, { FitToPage: true }),
        'Ajuste de la página'
    );
}

function escribir_bloque(excelize, f, hoja, fila_inicio, bloque, estilos) {
    const { titulo, columnas, filas, tipo_grafica } = bloque;

    verificar(f.SetCellValue(hoja, `A${fila_inicio}`, titulo), `Título de "${titulo}"`);
    verificar(f.MergeCell(hoja, `A${fila_inicio}`, `B${fila_inicio}`), `Combinar título de "${titulo}"`);
    verificar(
        f.SetCellStyle(hoja, `A${fila_inicio}`, `B${fila_inicio}`, estilos.titulo),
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
        f.SetCellStyle(hoja, `A${fila_datos_inicio}`, `B${fila_datos_fin}`, estilos.celda_datos),
        `Estilo de datos de "${titulo}"`
    );

    const ref_hoja = `'${hoja.replace(/'/g, "''")}'`;
    verificar(
        f.AddChart(hoja, `E${fila_inicio}`, {
            Type: excelize[tipo_grafica],
            Series: [
                {
                    Name: `${ref_hoja}!$B$${fila_encabezado}`,
                    Categories: `${ref_hoja}!$A$${fila_datos_inicio}:$A$${fila_datos_fin}`,
                    Values: `${ref_hoja}!$B$${fila_datos_inicio}:$B$${fila_datos_fin}`,
                },
            ],
            Title: { Paragraph: [{ Text: titulo }] },
            Legend: { Position: 'bottom' },
        }),
        `Gráfica de "${titulo}"`
    );

    const filas_ocupadas = Math.max(filas_seguras.length + 2, 15);
    return fila_inicio + filas_ocupadas + 3;
}

async function generar_reporte_estadisticas(datos) {
    const excelize = await obtener_excelize();

    const f = verificar(excelize.NewFile(), 'Crear libro');

    const BORDE_DELGADO = [
        { Type: 'left', Color: COLOR_BORDE, Style: 1 },
        { Type: 'top', Color: COLOR_BORDE, Style: 1 },
        { Type: 'right', Color: COLOR_BORDE, Style: 1 },
        { Type: 'bottom', Color: COLOR_BORDE, Style: 1 },
    ];

    const { style: estilo_encabezado_principal } = verificar(
        f.NewStyle({
            Font: { Bold: true, Size: 14, Color: 'FFFFFF' },
            Fill: { Type: 'pattern', Pattern: 1, Color: [COLOR_INSTITUCIONAL] },
            Alignment: { Horizontal: 'center', Vertical: 'center' },
        }),
        'Crear estilo de encabezado principal'
    );
    const { style: estilo_titulo } = verificar(
        f.NewStyle({
            Font: { Bold: true, Size: 12, Color: 'FFFFFF' },
            Fill: { Type: 'pattern', Pattern: 1, Color: [COLOR_INSTITUCIONAL] },
            Alignment: { Horizontal: 'center', Vertical: 'center' },
        }),
        'Crear estilo de título'
    );
    const { style: estilo_encabezado_tabla } = verificar(
        f.NewStyle({
            Font: { Bold: true, Color: 'FFFFFF' },
            Fill: { Type: 'pattern', Pattern: 1, Color: [COLOR_INSTITUCIONAL] },
            Alignment: { Horizontal: 'center', Vertical: 'center' },
            Border: BORDE_DELGADO,
        }),
        'Crear estilo de encabezado de tabla'
    );
    const { style: estilo_celda_datos } = verificar(
        f.NewStyle({
            Alignment: { Vertical: 'center' },
            Border: BORDE_DELGADO,
        }),
        'Crear estilo de celda de datos'
    );

    const logos = {
        sigss: await cargar_imagen('Logo_SIGSS.jpeg'),
        ssd: await cargar_imagen('SSD_Servicios_Durango_Azul.jpeg'),
    };

    const bloques = armar_bloques(datos);
    bloques.forEach((bloque, indice) => {
        const nombre_hoja = generar_nombre_hoja(bloque.titulo);
        if (indice === 0) {
            verificar(f.SetSheetName('Sheet1', nombre_hoja), `Nombrar hoja "${nombre_hoja}"`);
        } else {
            verificar(f.NewSheet(nombre_hoja), `Crear hoja "${nombre_hoja}"`);
        }

        escribir_encabezado(f, nombre_hoja, datos, estilo_encabezado_principal, logos);
        escribir_bloque(excelize, f, nombre_hoja, 5, bloque, {
            titulo: estilo_titulo,
            encabezado_tabla: estilo_encabezado_tabla,
            celda_datos: estilo_celda_datos,
        });
    });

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