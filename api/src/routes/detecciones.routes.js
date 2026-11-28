const express = require('express');
const router = express.Router();
const DeteccionesController = require('../controllers/detecciones.controller');
const { verificarToken, verificarRol } = require('../middleware/auth.middleware');

router.post('/registrar', verificarToken, verificarRol(1), DeteccionesController.registrar);
router.get('/historial', verificarToken, verificarRol(1, 2, 3, 4), DeteccionesController.buscar_historial);
router.get('/historial/:id_consulta', verificarToken, verificarRol(1, 2, 3, 4), DeteccionesController.obtener_detalle);

module.exports = router;