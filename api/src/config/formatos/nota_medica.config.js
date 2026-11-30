'use strict';

const campo = (col, fila = 0, extra = {}) => ({ col, fila, ...extra });
const centrado = { centrado: true };

module.exports = {
    id: 'nota-medica',
    plantilla: 'SIGSS-NOTA-MEDICA.xlsx',
    hoja: 'Nota Médica',

    registros: {
        fila_inicial: 1,
        altura_bloque: 35,
        maximo_por_hoja: 2,
        campos: {
            clues: campo('C', 2),
            nombre_unidad: campo('I', 2),
            expediente: campo('Q', 2),
            folio_receta: campo('C', 3),
            fecha: campo('I', 3),
            hora: campo('O', 3),

            paciente: campo('C', 5),
            curp: campo('Q', 5),
            sexo: campo('C', 6),
            edad: campo('G', 6),
            fecha_nacimiento: campo('M', 6),

            peso: campo('C', 7, centrado),
            talla: campo('G', 7, centrado),
            imc: campo('K', 7, centrado),
            frecuencia_cardiaca: campo('O', 7, centrado),
            frecuencia_respiratoria: campo('S', 7, centrado),
            temperatura: campo('C', 8, centrado),
            tension_arterial: campo('G', 8, centrado),
            saturacion_oxigeno: campo('M', 8, centrado),
            glucosa_capilar: campo('S', 8, centrado),

            motivo_consulta: campo('A', 11),
            padecimiento_actual: campo('A', 13),
            exploracion_fisica: campo('A', 15),
            resultado_estudios: campo('A', 17),

            diagnosticos: campo('A', 20),

            plan_tratamiento: campo('A', 24),

            pronostico: campo('C', 28),
            proxima_cita: campo('P', 28),
            medico: campo('C', 29),
            cedula_profesional: campo('R', 29),
        },
    },
};