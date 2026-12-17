const db = require('./database');

db.prepare(`
  UPDATE products SET masPedido = 1
  WHERE id IN (SELECT id FROM products ORDER BY id LIMIT 5)
`).run();

console.log('✅ Productos más pedidos actualizados');