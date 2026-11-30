'use strict';

const campo = (col, fila = 0, extra = {}) => ({ col, fila, ...extra });
const con_titulo = { titulo: true };
const centrado = { centrado: true };

module.exports = {
    id: 'salud-bucal',
    plantilla: 'SINBA-SIS-02-P-2026.xlsx',
    hoja: 'ANVERSO', 

    encabezado: {
        clues: 'B6',
        nombre_unidad: 'F6',
        curp_prestador: 'Q5',

        nombre_prestador: { celda: 'P6', titulo: true },
        tipo_personal: 'AC6',
        cedula_profesional: 'AX6',
    },

    fecha: {
        fila: 3,
        dia: { rango: ['AZ', 'AZ'] },
        mes: { rango: ['BD', 'BD'] },
        anio: { rango: ['BG', 'BG'] },
        estilo_base: 12,
        encoger_a_la_celda: false,
    },

    registros: {
        fila_inicial: 15,
        altura_bloque: 4,
        maximo_por_hoja: 5,
        campos: {
            
            servicio: campo('B'),
            derechohabiencia: campo('C'),
            folio_receta: campo('D'),
            expediente: campo('F'),
            curp: campo('C', 2),                     
            nombre: campo('C', 3, con_titulo),       

            edad: campo('H'),
            sexo: campo('I'),
            afromexicano: campo('J'),
            indigena: campo('K'),
            migrante: campo('L'),

            peso: campo('N', 0, con_titulo),
            talla: campo('N', 2, con_titulo),
            cintura: campo('O'),
            presion_diastolica: campo('P', 0, con_titulo),
            presion_sistolica: campo('P', 2, con_titulo),
            frecuencia_cardiaca: campo('Q', 0, con_titulo),
            frecuencia_respiratoria: campo('Q', 2, con_titulo),
            temperatura: campo('R'),
            saturacion_oxigeno: campo('S'),
            glucosa_ayuno: campo('T'),

            primera_vez_anio: campo('U'),
            discapacidad_a: campo('V', 0, con_titulo),
            discapacidad_b: campo('V', 1, con_titulo),
            discapacidad_c: campo('V', 3, con_titulo),
            relacion_temporal_motivo: campo('W'),

            diagnostico1: campo('X', 0),
            diagnostico2: campo('X', 1),
            diagnostico3: campo('X', 3),
            diagnostico2_primera_vez: campo('Z', 1, con_titulo),
            diagnostico3_primera_vez: campo('Z', 3, con_titulo),

            prev_deteccion_placa_bacteriana: campo('AA'),
            prev_instruccion_tecnica_cepillado: campo('AB'),
            prev_instruccion_uso_hilo: campo('AC'),
            prev_aplicacion_topica_fluor: campo('AD'),
            prev_aplicacion_barniz_fluor: campo('AE'),
            prev_limpieza_dental: campo('AF'),
            prev_raspado_alisado_radicular: campo('AG'),
            prev_rev_instruccion_higiene_protesis: campo('AH'),
            prev_rev_tejidos_bucales: campo('AI'),
            prev_instruccion_autoexploracion: campo('AJ'),
            prev_sellado_fosetas_fisuras: campo('AK'),

            cur_amalgama: campo('AL'),
            cur_resinas: campo('AM'),
            cur_ionomero_vidrio: campo('AN'),
            cur_alkasite: campo('AO'),
            cur_material_temporal: campo('AP'),
            cur_extraccion_diente_temporal: campo('AQ'),
            cur_extraccion_diente_permanente: campo('AR'),
            cur_terapia_pulpar: campo('AS'),
            cur_cirugia_bucal: campo('AT'),
            cur_farmacoterapia: campo('AU'),
            cur_otras_atenciones: campo('AV'),

            radiografias: campo('AW'),
            tratamiento_integral_terminado: campo('AX'),
            orientacion_salud: campo('AY'),

            consulta_integrada_linea_vida: campo('AZ'),
            presenta_cartilla: campo('BA'),
            esquema_vacunacion: campo('BB'),

            referido: campo('BC'),
            referido_nivel: campo('BD', 0, con_titulo),
            referido_especialidad: campo('BD', 2, con_titulo),
            contrarreferido: campo('BE'),
            teleconsulta_unidad: campo('BF'),
            teleconsulta_interpretacion_a: campo('BG', 0, con_titulo),
            teleconsulta_interpretacion_b: campo('BG', 2, con_titulo),
            teleconsulta_modalidad: campo('BH'),
            fecha_proxima_cita: campo('BI'),
        },
    },
};