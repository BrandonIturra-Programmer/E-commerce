const productosService = require('../services/productsService');

// ─── GET /productos ────────────────────────────────────────────────────────────
const listarProductos = (req, res) => {
  let productos = productosService.getAll();

  const sort = req.query.sort;
  if (sort === 'asc') {
    productos = productos.slice().sort((a, b) => a.precio - b.precio);
  } else if (sort === 'desc') {
    productos = productos.slice().sort((a, b) => b.precio - a.precio);
  }

  res.render('productos/lista', { productos, sort });
};

// ─── GET /productos/:id ────────────────────────────────────────────────────────
const verDetalle = (req, res) => {
  const id = parseInt(req.params.id);
  const producto = isNaN(id) ? null : productosService.getById(id);

  if (!producto) {
    return res.status(404).render('404');
  }

  const relacionados = productosService.getByCategoria(producto.categoria)
    .filter(p => p.id !== producto.id)
    .slice(0, 4);

  res.render('productos/detalle', { producto, relacionados });
};

// ─── GET /productos/categoria/:categoria ───────────────────────────────────────
const listarPorCategoria = (req, res) => {
  const categoria = req.params.categoria;
  const productos = productosService.getByCategoria(categoria);
  res.render('productos/categoria', { productos, categoria });
};

// ─── GET /productos/buscar?query= ──────────────────────────────────────────────
const buscarProductos = (req, res) => {
  const query = req.query.query || '';
  const productos = productosService.buscar(query);
  res.render('productos/busqueda', { productos, query });
};

module.exports = { listarProductos, verDetalle, listarPorCategoria, buscarProductos };