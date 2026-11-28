const express = require('express');
const router = express.Router();
const PlanificacionFamiliarController = require('../controllers/planificacion_familiar.controller');
const { verificarToken, verificarRol } = require('../middleware/auth.middleware');

router.post('/registrar', verificarToken, verificarRol(1), PlanificacionFamiliarController.registrar);

router.get('/historial', verificarToken, verificarRol(1, 2, 3, 4), PlanificacionFamiliarController.buscar_historial);
router.get('/historial/:id_consulta', verificarToken, verificarRol(1, 2, 3, 4), PlanificacionFamiliarController.obtener_detalle);

module.exports = router;