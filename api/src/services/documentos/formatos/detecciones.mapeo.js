'use strict';

const { resolver_catalogo } = require('../../../utils/catalogos');

module.exports = {
    
    servicio: { columna: 'servicio' },
    derechohabiencia: { columna: 'derechohabiencia' },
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
    
    glucosa_y_ayuno: {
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
    tiras_utilizadas: { columna: 'tiras_utilizadas' },
    primera_vez_anio: { columna: 'primera_vez_anio' },

    discapacidad_a: { columna: 'discapacidad_a' },
    discapacidad_b: { columna: 'discapacidad_b' },
    discapacidad_c: { columna: 'discapacidad_c' },

    prueba_rapida_hcg: { columna: 'prueba_rapida_hcg', catalogo: 'resultado_deteccion' },
    esta_embarazada: { columna: 'esta_embarazada', catalogo: 'respuesta_tamizaje' },

    frecuentemente_triste: { columna: 'frecuentemente_triste', catalogo: 'respuesta_tamizaje' },
    depresion: { columna: 'depresion', catalogo: 'resultado_deteccion' },
    ansiedad: { columna: 'ansiedad', catalogo: 'resultado_deteccion' },

    revaloracion_ha_olvidado: { columna: 'revaloracion_ha_olvidado', catalogo: 'respuesta_tamizaje' },
    revaloracion_alteracion_memoria: { columna: 'revaloracion_alteracion_memoria', catalogo: 'resultado_deteccion' },
    revaloracion_demencia_id: { columna: 'revaloracion_demencia_id', catalogo: 'resultado_demencia_osteoporosis' },
    revaloracion_fuga_orina: { columna: 'revaloracion_fuga_orina', catalogo: 'respuesta_tamizaje' },
    revaloracion_incontinencia_urinaria: { columna: 'revaloracion_incontinencia_urinaria', catalogo: 'resultado_deteccion' },
    revaloracion_tiene_caidas: { columna: 'revaloracion_tiene_caidas', catalogo: 'respuesta_tamizaje' },
    revaloracion_sindrome_caidas: { columna: 'revaloracion_sindrome_caidas', catalogo: 'resultado_deteccion' },
    revaloracion_estabilidad_marcha: { columna: 'revaloracion_estabilidad_marcha', catalogo: 'resultado_deteccion' },
    revaloracion_estado_nutricion: { columna: 'revaloracion_estado_nutricion', catalogo: 'resultado_deteccion' },
    revaloracion_actividades_basicas: { columna: 'revaloracion_actividades_basicas', catalogo: 'respuesta_tamizaje' },
    revaloracion_evaluacion_abvd: { columna: 'revaloracion_evaluacion_abvd', catalogo: 'resultado_deteccion' },
    revaloracion_actividades_instrumentales: { columna: 'revaloracion_actividades_instrumentales', catalogo: 'respuesta_tamizaje' },
    revaloracion_evaluacion_aivd: { columna: 'revaloracion_evaluacion_aivd', catalogo: 'resultado_deteccion' },
    
    revaloracion_grupo_edad_id: { columna: 'revaloracion_grupo_edad_id', catalogo: 'edad_cuidador' },
    revaloracion_sexo_id: { columna: 'revaloracion_sexo_id', catalogo: 'sexo_biologico' },
    revaloracion_resultado: { columna: 'revaloracion_resultado', catalogo: 'resultado_deteccion' },

    riesgo_fracturas_osteoporosis_id: { columna: 'riesgo_fracturas_osteoporosis_id', catalogo: 'resultado_demencia_osteoporosis' },

    cardio_diabetes_mellitus: { columna: 'cardio_diabetes_mellitus', catalogo: 'resultado_deteccion' },
    cardio_hipertension_arterial: { columna: 'cardio_hipertension_arterial', catalogo: 'resultado_deteccion' },
    cardio_obesidad: { columna: 'cardio_obesidad', catalogo: 'resultado_deteccion' },
    cardio_dislipidemias: { columna: 'cardio_dislipidemias', catalogo: 'resultado_deteccion' },
    cardio_enfermedad_renal_cronica: { columna: 'cardio_enfermedad_renal_cronica', catalogo: 'resultado_deteccion' },

    consumo_alcohol: { columna: 'consumo_alcohol', catalogo: 'resultado_deteccion' },
    consumo_tabaco: { columna: 'consumo_tabaco', catalogo: 'resultado_deteccion' },
    consumo_cannabis: { columna: 'consumo_cannabis', catalogo: 'resultado_deteccion' },
    consumo_cocaina: { columna: 'consumo_cocaina', catalogo: 'resultado_deteccion' },
    consumo_metanfetaminas: { columna: 'consumo_metanfetaminas', catalogo: 'resultado_deteccion' },
    consumo_inhalables: { columna: 'consumo_inhalables', catalogo: 'resultado_deteccion' },
    consumo_opiaceos: { columna: 'consumo_opiaceos', catalogo: 'resultado_deteccion' },
    consumo_alucinogenos: { columna: 'consumo_alucinogenos', catalogo: 'resultado_deteccion' },
    consumo_tranquilizantes: { columna: 'consumo_tranquilizantes', catalogo: 'resultado_deteccion' },
    consumo_otras_sustancias: { columna: 'consumo_otras_sustancias', catalogo: 'resultado_deteccion' },

    its_grupo_poblacional: { columna: 'its_grupo_poblacional' },
    its_resultado_b24x: { columna: 'its_resultado_b24x' },
    its_resultado_a539: { columna: 'its_resultado_a539' },
    
    its_tipo_prueba_id: { columna: 'its_tipo_prueba_id' },
    its_resultado_gonorrea: { columna: 'its_resultado_gonorrea' },
    its_resultado_hepatitis_b: { columna: 'its_resultado_hepatitis_b' },
    its_resultado_herpes_genital: { columna: 'its_resultado_herpes_genital' },
    its_resultado_chlamydia: { columna: 'its_resultado_chlamydia' },
    its_resultado_vph: { columna: 'its_resultado_vph' },

    cancer_cervicouterino_realizado: { columna: 'cancer_cervicouterino_realizado' },
    cancer_cervicouterino_resultado: { columna: 'cancer_cervicouterino_resultado' },
    exploracion_cancer_mama_id: { columna: 'exploracion_cancer_mama_id', catalogo: 'exploracion_cancer_mama' },
    
    violencia_sexual: { columna: 'violencia_sexual', catalogo: 'resultado_deteccion' },
    violencia_mujeres_15_anos: { columna: 'violencia_mujeres_15_anos', catalogo: 'resultado_deteccion' },
    sindrome_turner: { columna: 'sindrome_turner', catalogo: 'resultado_deteccion' },

    hiperplasia_prostatica: { columna: 'hiperplasia_prostatica', catalogo: 'resultado_deteccion' },
    reactivos_antigeno_prostatico_id: { columna: 'reactivos_antigeno_prostatico_id' },

    probable_tb_estudio: { columna: 'probable_tb_estudio', catalogo: 'respuesta_tamizaje' },

    espirometria_vef1_cvf: { columna: 'espirometria_vef1_cvf' },
    espirometria_lin: { columna: 'espirometria_lin' },
    espirometria_resultado_id: { columna: 'espirometria_resultado_id' },

    presenta_cartilla: { columna: 'presenta_cartilla', booleano: true },
};