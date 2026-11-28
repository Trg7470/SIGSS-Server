const express = require('express');
const router = express.Router();
const ConsultaExternaController = require('../controllers/consulta_externa.controller');
const { verificarToken, verificarRol } = require('../middleware/auth.middleware');

router.post('/registrar', verificarToken, verificarRol(1), ConsultaExternaController.registrar);

router.get('/historial', verificarToken, verificarRol(1, 2, 3, 4), ConsultaExternaController.buscar_historial);
router.get('/historial/:id_consulta', verificarToken, verificarRol(1, 2, 3, 4), ConsultaExternaController.obtener_detalle);

module.exports = router;