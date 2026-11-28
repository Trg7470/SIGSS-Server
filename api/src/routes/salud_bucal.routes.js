const express = require('express');
const router = express.Router();
const SaludBucalController = require('../controllers/salud_bucal.controller');
const { verificarToken, verificarRol } = require('../middleware/auth.middleware');

router.post('/registrar', verificarToken, verificarRol(1), SaludBucalController.registrar);

router.get('/historial', verificarToken, verificarRol(1, 2, 3, 4), SaludBucalController.buscar_historial);
router.get('/historial/:id_consulta', verificarToken, verificarRol(1, 2, 3, 4), SaludBucalController.obtener_detalle);

module.exports = router;