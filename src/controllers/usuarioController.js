const usersService = require('../services/usersService');

// ─── GET /usuarios ─────────────────────────────────────────────────────────────
const listarUsuarios = (req, res) => {
  const usuarios = usersService.getAll();
  res.render('usuarios/lista', { usuarios });
};

// ─── GET /usuarios/:id ─────────────────────────────────────────────────────────
const verUsuario = (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = isNaN(id) ? null : usersService.getById(id);

  if (!usuario) {
    return res.status(404).render('404');
  }

  res.render('usuarios/detalle', { usuario });
};

module.exports = { listarUsuarios, verUsuario };