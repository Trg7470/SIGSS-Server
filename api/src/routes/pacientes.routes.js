const router = require('express').Router();
const PacientesController = require('../controllers/pacientes.controller');
const { verificarToken, verificarRol } = require('../middleware/auth.middleware');

// Médico (1), Personal administrativo (2) y Administrador (3) pueden
// consultar pacientes. Solo Médico y Personal administrativo pueden
// registrar o modificar. Jefe de Jurisdicción (4) queda fuera por completo.

router.post(
    '/buscar',
    verificarToken,
    verificarRol(1, 2, 3),
    PacientesController.buscar_paciente
);

router.get(
    '/listar',
    verificarToken,
    verificarRol(1, 2, 3),
    PacientesController.listar_pacientes
);

router.get(
    '/:Id_Paciente',
    verificarToken,
    verificarRol(1, 2, 3),
    PacientesController.consultar_paciente
);

router.post(
    '/registrar',
    verificarToken,
    verificarRol(1, 2),
    PacientesController.registrar_paciente
);

router.put(
    '/:Id_Paciente',
    verificarToken,
    verificarRol(1, 2),
    PacientesController.actualizar_paciente
);

module.exports = router;