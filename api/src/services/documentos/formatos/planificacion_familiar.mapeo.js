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
    glucosa_ayuno: { columna: 'glucosa_ayuno', booleano: true },

    primera_vez_anio: { columna: 'primera_vez_anio', booleano: true },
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

    puerpera_aceptante: { columna: 'puerpera_aceptante', booleano: true },
    metodo_oral: { columna: 'metodo_oral' },
    metodo_inyectable_mensual: { columna: 'metodo_inyectable_mensual' },
    metodo_inyectable_bimestral: { columna: 'metodo_inyectable_bimestral' },
    metodo_inyectable_trimestral: { columna: 'metodo_inyectable_trimestral' },
    implante_subdermico_a: { columna: 'implante_subdermico_a' },
    implante_subdermico_b: { columna: 'implante_subdermico_b' },
    metodo_parche_dermico: { columna: 'metodo_parche_dermico' },
    metodo_diu: { columna: 'metodo_diu' },
    metodo_diu_medicado: { columna: 'metodo_diu_medicado' },
    metodo_quirurgico: { columna: 'metodo_quirurgico' },
    metodo_preservativo: { columna: 'metodo_preservativo' },
    metodo_preservativo_femenino: { columna: 'metodo_preservativo_femenino' },
    metodo_otro: { columna: 'metodo_otro' },
    anticoncepcion_emergencia: { columna: 'anticoncepcion_emergencia', booleano: true },
    alta_azoospermia_vasectomia: { columna: 'alta_azoospermia_vasectomia', booleano: true },

    orientacion_planificacion_familiar: { columna: 'orientacion_planificacion_familiar', booleano: true },
    orientacion_prevencion_its: { columna: 'orientacion_prevencion_its', booleano: true },
    orientacion_prevencion_embarazo: { columna: 'orientacion_prevencion_embarazo', booleano: true },
    otras_atenciones_ssra: { columna: 'otras_atenciones_ssra', booleano: true },

    consulta_integrada_linea_vida: { columna: 'consulta_integrada_linea_vida', booleano: true },
    presenta_cartilla: { columna: 'presenta_cartilla', booleano: true },
    esquema_vacunacion: { columna: 'esquema_vacunacion_id', catalogo: 'esquema_vacunacion' },

    referido: { columna: 'referido', booleano: true },
    referido_nivel: { columna: 'referido_nivel' },
    referido_especialidad: { columna: 'referido_especialidad' },
    contrarreferido: { columna: 'contrarreferido', booleano: true },
    teleconsulta_unidad: { columna: 'teleconsulta_unidad', booleano: true },
    teleconsulta_interpretacion_a: { columna: 'teleconsulta_interpretacion_a' },
    teleconsulta_interpretacion_b: { columna: 'teleconsulta_interpretacion_b' },
    teleconsulta_modalidad: { columna: 'teleconsulta_modalidad_id', catalogo: 'modalidad' },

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