const categoriesService = require('../services/categoriesService');

// ─── GET /categorias ───────────────────────────────────────────────────────────
const listarCategorias = (req, res) => {
  const categorias = categoriesService.getAll();
  res.render('categorias/lista', { categorias });
};

// ─── GET /categorias/:id ───────────────────────────────────────────────────────
const verCategoria = (req, res) => {
  const id = parseInt(req.params.id);
  const categoria = isNaN(id) ? null : categoriesService.getById(id);

  if (!categoria) {
    return res.status(404).render('404');
  }

  const productos = categoriesService.getProductosByCategoria(id);
  res.render('productos/categoria', { productos, categoria: categoria.nombre });
};

module.exports = { listarCategorias, verCategoria };