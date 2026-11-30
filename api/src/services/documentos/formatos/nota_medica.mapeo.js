'use strict';

const { resolver_catalogo } = require('../../../utils/catalogos');

function formatear_fecha(valor) {
    if (!valor) return undefined;
    if (valor instanceof Date && !Number.isNaN(valor.getTime())) {
        const dia = String(valor.getDate()).padStart(2, '0');
        const mes = String(valor.getMonth() + 1).padStart(2, '0');
        return `${dia}/${mes}/${valor.getFullYear()}`;
    }
    const iso = String(valor).slice(0, 10);
    const [anio, mes, dia] = iso.split('-');
    if (!anio || !mes || !dia) return undefined;
    return `${dia}/${mes}/${anio}`;
}

function formatear_hora(valor) {
    if (!valor) return undefined;
    return String(valor).slice(0, 5);
}

function calcular_imc(peso, talla_cm) {
    const p = Number(peso);
    const t = Number(talla_cm);
    if (!p || !t) return undefined;
    const metros = t / 100;
    return (p / (metros * metros)).toFixed(1);
}

module.exports = {
    clues: { columna: 'clues' },
    nombre_unidad: { columna: 'nombre_unidad' },
    expediente: { columna: 'expediente' },
    folio_receta: { columna: 'folio_receta' },
    fecha: { calcular: (fila) => formatear_fecha(fila.fecha) },
    hora: { calcular: (fila) => formatear_hora(fila.hora) },
    proxima_cita: { calcular: (fila) => formatear_fecha(fila.fecha_proxima_cita) },

    paciente: { columna: 'nombre' },
    curp: { columna: 'curp' },
    sexo: { columna: 'sexo_biologico_id', catalogo: 'sexo_biologico' },
    edad: {
        calcular: (fila) => {
            if (fila.edad === null || fila.edad === undefined) return undefined;
            const unidad = resolver_catalogo('clave_edad', fila.clave_edad_id);
            return `${fila.edad} ${unidad}`;
        },
    },
    fecha_nacimiento: { calcular: (fila) => formatear_fecha(fila.fecha_nacimiento) },
    medico: { columna: 'nombre_prestador' },
    cedula_profesional: { columna: 'cedula_profesional' },

    peso: { columna: 'peso' },
    talla: { columna: 'talla' },
    imc: { calcular: (fila) => calcular_imc(fila.peso, fila.talla) },
    frecuencia_cardiaca: { columna: 'frecuencia_cardiaca' },
    frecuencia_respiratoria: { columna: 'frecuencia_respiratoria' },
    temperatura: { columna: 'temperatura' },
    tension_arterial: {
        calcular: (fila) => (fila.presion_sistolica != null && fila.presion_diastolica != null)
            ? `${fila.presion_sistolica}/${fila.presion_diastolica}`
            : undefined,
    },
    saturacion_oxigeno: { columna: 'saturacion_oxigeno' },
    glucosa_capilar: { columna: 'glucosa_capilar' },

    motivo_consulta: { columna: 'motivo_consulta' },
    padecimiento_actual: { columna: 'padecimiento_actual' },
    exploracion_fisica: { columna: 'exploracion_fisica' },
    resultado_estudios: { columna: 'resultado_estudios' },

    diagnosticos: {
        calcular: (fila) => {
            const lineas = [fila.diagnostico1, fila.diagnostico2, fila.diagnostico3]
                .filter(Boolean)
                .map((nombre) => ` | ${nombre}`);
            return lineas.length ? lineas.join('\n') : undefined;
        },
    },

    plan_tratamiento: {
        calcular: (fila) => {
            const lineas = [fila.tratamiento1, fila.tratamiento2, fila.tratamiento3]
                .filter(Boolean);
            return lineas.length ? lineas.join('\n') : undefined;
        },
    },

    pronostico: { columna: 'pronostico' },
};