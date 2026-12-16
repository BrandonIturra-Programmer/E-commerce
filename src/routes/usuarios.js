const express = require('express');
const router = express.Router();
const { listarUsuarios, verUsuario } = require('../controllers/usuarioController');

router.get('/', listarUsuarios);
router.get('/:id', verUsuario);

module.exports = router;