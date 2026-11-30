'use strict';

const { resolver_catalogo } = require('../../../utils/catalogos');

module.exports = {
    servicio: { columna: 'servicio' },
    derechohabiencia: { columna: 'derechohabiencia' },
    folio_receta: { columna: 'folio_receta' },
    expediente: { columna: 'expediente' },
    curp: { columna: 'curp' },
    nombre: { columna: 'nombre_paciente' },

    edad: {
        calcular: (fila) => {
            if (fila.edad === null || fila.edad === undefined) return undefined;
            const unidad = resolver_catalogo('clave_edad', fila.clave_edad_id);
            return `${fila.edad} ${unidad}`;
        },
    },

    sexo: { columna: 'sexo_biologico_id', catalogo: 'sexo_biologico' },

    migrante: { columna: 'migrante_id', catalogo: 'migrante' },

    afromexicano: { columna: 'afromexicano', booleano: true },
    indigena: { columna: 'indigena', booleano: true },

    peso: { columna: 'peso' },
    talla: { columna: 'talla' },
    cintura: { columna: 'cintura' },
    presion_diastolica: { columna: 'presion_diastolica' },
    presion_sistolica: { columna: 'presion_sistolica' },
    frecuencia_cardiaca: { columna: 'frecuencia_cardiaca' },
    frecuencia_respiratoria: { columna: 'frecuencia_respiratoria' },
    temperatura: { columna: 'temperatura' },
    saturacion_oxigeno: { columna: 'saturacion_oxigeno' },

    glucosa_ayuno: {
        calcular: (fila) => {
            const partes = [];
            if (fila.glucosa !== null && fila.glucosa !== undefined) {
                partes.push(`${fila.glucosa} mg/dL`);
            }
            if (fila.glucosa_ayuno !== null && fila.glucosa_ayuno !== undefined) {
                partes.push(fila.glucosa_ayuno ? 'Si' : 'No');
            }
            return partes.length ? partes.join(' / ') : undefined;
        },
    },


    primera_vez_anio: { columna: 'primera_vez_anio' },
    relacion_temporal_motivo: {
        calcular: (fila) => resolver_catalogo('rt', fila.relacion_temporal_motivo_id, 'clave'),
    },
    discapacidad_a: { columna: 'discapacidad_a' },
    discapacidad_b: { columna: 'discapacidad_b' },
    discapacidad_c: { columna: 'discapacidad_c' },

    diagnostico1: { columna: 'diagnostico1' },
    diagnostico2: { columna: 'diagnostico2' },
    diagnostico3: { columna: 'diagnostico3' },
    diagnostico2_primera_vez: { columna: 'diagnostico2_primera_vez', booleano: true },
    diagnostico3_primera_vez: { columna: 'diagnostico3_primera_vez', booleano: true },

    prev_deteccion_placa_bacteriana: { columna: 'prev_deteccion_placa_bacteriana', booleano: true },
    prev_instruccion_tecnica_cepillado: { columna: 'prev_instruccion_tecnica_cepillado', booleano: true },
    prev_instruccion_uso_hilo: { columna: 'prev_instruccion_uso_hilo', booleano: true },
    prev_aplicacion_topica_fluor: { columna: 'prev_aplicacion_topica_fluor', booleano: true },
    prev_aplicacion_barniz_fluor: { columna: 'prev_aplicacion_barniz_fluor', booleano: true },
    prev_limpieza_dental: { columna: 'prev_limpieza_dental', booleano: true },
    prev_raspado_alisado_radicular: { columna: 'prev_raspado_alisado_radicular', booleano: true },
    prev_rev_instruccion_higiene_protesis: { columna: 'prev_rev_instruccion_higiene_protesis', booleano: true },
    prev_rev_tejidos_bucales: { columna: 'prev_rev_tejidos_bucales', booleano: true },
    prev_instruccion_autoexploracion: { columna: 'prev_instruccion_autoexploracion', booleano: true },

    prev_sellado_fosetas_fisuras: { columna: 'prev_sellado_fosetas_fisuras' },

    cur_amalgama: { columna: 'cur_amalgama' },
    cur_resinas: { columna: 'cur_resinas' },
    cur_ionomero_vidrio: { columna: 'cur_ionomero_vidrio' },
    cur_alkasite: { columna: 'cur_alkasite' },
    cur_material_temporal: { columna: 'cur_material_temporal' },
    cur_extraccion_diente_temporal: { columna: 'cur_extraccion_diente_temporal' },
    cur_extraccion_diente_permanente: { columna: 'cur_extraccion_diente_permanente' },
    cur_terapia_pulpar: { columna: 'cur_terapia_pulpar' },

    cur_cirugia_bucal: { columna: 'cur_cirugia_bucal', booleano: true },
    cur_farmacoterapia: { columna: 'cur_farmacoterapia', booleano: true },
    cur_otras_atenciones: { columna: 'cur_otras_atenciones' },

    radiografias: { columna: 'radiografias' },
    tratamiento_integral_terminado: { columna: 'tratamiento_integral_terminado', booleano: true },
    orientacion_salud: { columna: 'orientacion_salud', booleano: true },

    consulta_integrada_linea_vida: { columna: 'consulta_integrada_linea_vida', booleano: true },
    presenta_cartilla: { columna: 'presenta_cartilla', booleano: true },

    esquema_vacunacion: { columna: 'esquema_vacunacion_id' },

    referido: { columna: 'referido', booleano: true },

    referido_nivel: { columna: 'referido_nivel' },
    referido_especialidad: { columna: 'servicio' },
    contrarreferido: { columna: 'contrarreferido', booleano: true },
    teleconsulta_unidad: { columna: 'teleconsulta_unidad', booleano: true },
    teleconsulta_interpretacion_a: { columna: 'teleconsulta_interpretacion_a' },
    teleconsulta_interpretacion_b: { columna: 'teleconsulta_interpretacion_b' },
    teleconsulta_modalidad: { columna: 'teleconsulta_modalidad_id' },
    
    fecha_proxima_cita: {
        calcular: (fila) => {
            const fecha = fila.fecha_proxima_cita;
            if (!fecha) {
                return undefined;
            }
            if (fecha instanceof Date) {
                const dia = String(fecha.getDate()).padStart(2, '0');
                const mes = String(fecha.getMonth() + 1).padStart(2, '0');
                return `${dia}/${mes}/${fecha.getFullYear()}`;
            }
            return String(fecha);
        },
    },
};