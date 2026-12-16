const express = require('express');
const router = express.Router();
const { listarCategorias, verCategoria } = require('../controllers/categoriaController');

router.get('/', listarCategorias);
router.get('/:id', verCategoria);

module.exports = router;