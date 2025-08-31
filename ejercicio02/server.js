// ejercicio02/server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');


// Helper para comparaciones (para {{#if (gt a b)}})
Handlebars.registerHelper('gt', (a, b) => Number(a) > Number(b));

const render = (viewName, model = {}) => {
  const file = path.join(__dirname, 'views', `${viewName}.hbs`);
  const source = fs.readFileSync(file, 'utf8');
  const template = Handlebars.compile(source);
  return template(model);
};

const students = [
  { nombre: 'Ana', nota: 18 },
  { nombre: 'Luis', nota: 14 },
  { nombre: 'María', nota: 16 },
  { nombre: 'Diego', nota: 12 },
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (req.url === '/') {
    return res.end(render('home', {
      title: 'Home',
      message: 'Bienvenido al laboratorio de Node.js',
      fecha: new Date().toLocaleDateString('es-PE'),
      students,
    }));
  }
  if (req.url === '/about') {
    return res.end(render('about', {
      curso: 'Desarrollo de Aplicaciones Web Avanzado',
      profesor: 'William Arevalo',
      fecha: new Date().toLocaleDateString('es-PE'),
    }));
  }
  if (req.url === '/students') {
    return res.end(render('students', { students }));
  }

  res.statusCode = 404;
  res.end('<h1>404</h1>');
});

server.listen(3000, () => console.log('✅ Handlebars: http://localhost:3000'));
