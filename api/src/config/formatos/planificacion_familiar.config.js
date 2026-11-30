'use strict';

const campo = (col, fila = 0, extra = {}) => ({ col, fila, ...extra });
const con_titulo = { titulo: true };
const centrado = { centrado: true };
const desborda = { desborda: true };

module.exports = {
    id: 'planificacion-familiar',
    plantilla: 'SINBA-SIS-CAPF-P-2026.xlsx',
    hoja: 'ANVERSO',

    encabezado: {
        clues: 'B6',
        nombre_unidad: 'F6',
        curp_prestador: 'P5',
        nombre_prestador: { celda: 'O6', titulo: true},
        tipo_personal: 'AA6',
        cedula_profesional: 'AU6',
    },

    fecha: {
        fila: 3,
        dia: { rango: ['AT', 'AU'] },
        mes: { rango: ['AV', 'AY'] },
        anio: { rango: ['AZ', 'BA'] },
        estilo_base: 3,
    },

    registros: {
        fila_inicial: 13,
        altura_bloque: 4,
        maximo_por_hoja: 5,
        campos: {
            servicio: campo('B'),
            derechohabiencia: campo('C'),
            folio_receta: campo('D'),
            expediente: campo('F'),
            curp: campo('C', 2, { ...con_titulo, ...desborda }),
            nombre: campo('C', 3, con_titulo),

            edad: campo('H'),
            sexo: campo('I'),
            afromexicano: campo('J'),
            indigena: campo('K'),
            migrante: campo('L'),

            peso: campo('M', 1, centrado),
            talla: campo('M', 3, centrado),
            cintura: campo('N'),
            presion_diastolica: campo('O', 0, con_titulo),
            presion_sistolica: campo('O', 2, con_titulo),
            frecuencia_cardiaca: campo('P', 1, centrado),
            frecuencia_respiratoria: campo('P', 3, centrado),
            temperatura: campo('Q'),
            saturacion_oxigeno: campo('R'),
            glucosa_ayuno: campo('S'),

            primera_vez_anio: campo('T'),
            discapacidad_a: campo('U', 0, con_titulo),
            discapacidad_b: campo('U', 1, con_titulo),
            discapacidad_c: campo('U', 3, con_titulo),
            relacion_temporal_motivo: campo('V'),

            diagnostico1: campo('W', 0),
            diagnostico2: campo('W', 1),
            diagnostico3: campo('W', 3),
            diagnostico2_primera_vez: campo('Y', 1, con_titulo),
            diagnostico3_primera_vez: campo('Y', 3, con_titulo),

            puerpera_aceptante: campo('Z'),
            metodo_oral: campo('AA'),
            metodo_inyectable_mensual: campo('AB'),
            metodo_inyectable_bimestral: campo('AC'),
            metodo_inyectable_trimestral: campo('AD'),
            implante_subdermico_a: campo('AE', 1, centrado),
            implante_subdermico_b: campo('AE', 3, centrado),
            metodo_parche_dermico: campo('AF'),
            metodo_diu: campo('AG'),
            metodo_diu_medicado: campo('AH'),
            metodo_quirurgico: campo('AI'),
            metodo_preservativo: campo('AJ'),
            metodo_preservativo_femenino: campo('AK'),
            metodo_otro: campo('AL'),
            anticoncepcion_emergencia: campo('AM'),
            alta_azoospermia_vasectomia: campo('AN'),

            orientacion_planificacion_familiar: campo('AO'),
            orientacion_prevencion_its: campo('AP'),
            orientacion_prevencion_embarazo: campo('AQ'),
            otras_atenciones_ssra: campo('AR'),

            consulta_integrada_linea_vida: campo('AS'),
            presenta_cartilla: campo('AT'),
            esquema_vacunacion: campo('AU'),

            referido: campo('AV'),
            referido_nivel: campo('AW', 1, centrado),
            referido_especialidad: campo('AW', 3, centrado),
            contrarreferido: campo('AX'),
            teleconsulta_unidad: campo('AY'),
            teleconsulta_interpretacion_a: campo('AZ', 1, centrado),
            teleconsulta_interpretacion_b: campo('AZ', 3, centrado),
            teleconsulta_modalidad: campo('BA'),

            fecha_proxima_cita: campo('BB'),
        },
    },
};