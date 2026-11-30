'use strict';

const campo = (col, fila = 0, extra = {}) => ({ col, fila, ...extra });
const con_titulo = { titulo: true };
const limpia_si_vacio = { limpiar_si_vacio: true };

module.exports = {
    id: 'detecciones',
    plantilla: 'SINBA-SIS-DET-P-2026.xlsx',
    hoja: 'ANVERSO', 

    encabezado: {
        clues: 'B6',
        nombre_unidad: 'F6',
        curp_prestador: 'Q5',
        nombre_prestador: { celda: 'P6', titulo: true },
        tipo_personal: 'AM6',
        cedula_profesional: 'BO6',
    },

    fecha: {
        fila: 3,
        dia: { rango: ['BR', 'BR'] },
        mes: { rango: ['BU', 'BU'] },
        anio: { rango: ['BX', 'BX'] },
        estilo_base: 12,
        encoger_a_la_celda: false,
    },

    registros: {
        fila_inicial: 14,
        altura_bloque: 4,
        maximo_por_hoja: 5,

        campos: {
            servicio: campo('B'),
            derechohabiencia: campo('C'),
            expediente: campo('D'),

            curp: campo('C', 2),                     
            nombre: campo('C', 3, con_titulo),       

            edad: campo('H'),
            sexo: campo('I'),
            afromexicano: campo('J'),
            indigena: campo('K'),
            migrante: campo('L'),

            peso: campo('M', 0, con_titulo),
            talla: campo('M', 2, con_titulo),
            cintura: campo('N'),
            presion_diastolica: campo('O', 0, con_titulo),
            presion_sistolica: campo('O', 2, con_titulo),
            frecuencia_cardiaca: campo('P', 0, con_titulo),
            frecuencia_respiratoria: campo('P', 2, con_titulo),
            temperatura: campo('Q'),
            saturacion_oxigeno: campo('R'),

            glucosa_y_ayuno: campo('S'),
            tiras_utilizadas: campo('T'),
            primera_vez_anio: campo('U'),

            discapacidad_a: campo('V', 0, con_titulo),
            discapacidad_b: campo('V', 1, con_titulo),
            discapacidad_c: campo('V', 3, con_titulo),

            prueba_rapida_hcg: campo('W'),
            esta_embarazada: campo('X'),

            frecuentemente_triste: campo('Y'),
            depresion: campo('Z'),
            ansiedad: campo('AA'),

            revaloracion_ha_olvidado: campo('AB'),
            revaloracion_alteracion_memoria: campo('AC'),
            revaloracion_demencia_id: campo('AD'),
            revaloracion_fuga_orina: campo('AE'),
            revaloracion_incontinencia_urinaria: campo('AF'),
            revaloracion_tiene_caidas: campo('AG'),
            revaloracion_sindrome_caidas: campo('AH'),
            revaloracion_estabilidad_marcha: campo('AI'),
            revaloracion_estado_nutricion: campo('AJ'),
            revaloracion_actividades_basicas: campo('AK'),
            revaloracion_evaluacion_abvd: campo('AL'),
            revaloracion_actividades_instrumentales: campo('AM'),
            revaloracion_evaluacion_aivd: campo('AN'),
        
            revaloracion_grupo_edad_id: campo('AO'),
            revaloracion_sexo_id: campo('AP'),
            revaloracion_resultado: campo('AQ'),

            riesgo_fracturas_osteoporosis_id: campo('AR'),

            cardio_diabetes_mellitus: campo('AS'),
            cardio_hipertension_arterial: campo('AT'),
            cardio_obesidad: campo('AU'),
            cardio_dislipidemias: campo('AV'),
            cardio_enfermedad_renal_cronica: campo('AW'),

            consumo_alcohol: campo('AX'),
            consumo_tabaco: campo('AY'),
            consumo_cannabis: campo('AZ'),
            consumo_cocaina: campo('BA'),
            consumo_metanfetaminas: campo('BB'),
        
            consumo_inhalables: campo('BC'),
            consumo_opiaceos: campo('BD'),
            consumo_alucinogenos: campo('BE'),
            consumo_tranquilizantes: campo('BF'),
            consumo_otras_sustancias: campo('BG'),

            its_grupo_poblacional: campo('BH'),
            its_resultado_b24x: campo('BI'),
            its_resultado_a539: campo('BJ', 0, limpia_si_vacio),
            its_tipo_prueba_id: campo('BJ', 2, limpia_si_vacio),
            its_resultado_gonorrea: campo('BK'),
            its_resultado_hepatitis_b: campo('BL'),
            its_resultado_herpes_genital: campo('BM'),
            its_resultado_chlamydia: campo('BN'),
            its_resultado_vph: campo('BO'),

            cancer_cervicouterino_realizado: campo('BP', 0, limpia_si_vacio),
            cancer_cervicouterino_resultado: campo('BP', 2, limpia_si_vacio),
            exploracion_cancer_mama_id: campo('BQ'),
            violencia_sexual: campo('BR'),
            violencia_mujeres_15_anos: campo('BS'),
            sindrome_turner: campo('BT'),

            hiperplasia_prostatica: campo('BU'),
            reactivos_antigeno_prostatico_id: campo('BV'),

            probable_tb_estudio: campo('BW'),
        
            espirometria_vef1_cvf: campo('BX', 0, con_titulo),
            espirometria_lin: campo('BX', 1, con_titulo),
            espirometria_resultado_id: campo('BX', 3, limpia_si_vacio),

            presenta_cartilla: campo('BY'),
        },
    },
};