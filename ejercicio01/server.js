// ejercicio01/server.js
const http = require('http');

const html = (title, body) => `
<!doctype html><html lang="es"><meta charset="utf-8">
<title>${title}</title>
<body style="font-family:system-ui;max-width:800px;margin:40px auto">
<nav>
  <a href="/">Home</a> |
  <a href="/about">About</a> |
  <a href="/contact">Contact</a> |
  <a href="/services">Services</a> |
  <a href="/otra">Ruta 404</a> |
  <a href="/error">Forzar 500</a>
</nav><hr/>
${body}
</body></html>
`;

const routes = {
  '/':       { status: 200, body: html('Inicio', '<h1>Página principal</h1><p>Hola 👋</p>') },
  '/about':  { status: 200, body: html('Acerca de', '<h1>Acerca de</h1><p>Laboratorio Semana 02</p>') },
  '/contact':{ status: 200, body: html('Contacto', '<h1>Contacto</h1><p>email@ejemplo.com</p>') },
  // ✔ Tarea: nueva ruta /services
  '/services': { status: 200, body: html('Servicios', `
      <h1>Servicios</h1>
      <ul>
        <li>Desarrollo Web</li>
        <li>APIs REST</li>
        <li>Integraciones</li>
      </ul>
  `)},
  // ✔ Tarea: ruta que devuelve 500
  '/error': { status: 500, body: html('Error', '<h1>500 Error interno</h1><p>Algo salió mal.</p>') },
};

const server = http.createServer((req, res) => {
  const route = routes[req.url];
  if (route) {
    res.writeHead(route.status, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(route.body);
  }
  // 404 por defecto
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html('No encontrado', '<h1>404</h1><p>Ruta no encontrada.</p>'));
});

server.listen(3000, () => console.log('✅ Servidor: http://localhost:3000'));
