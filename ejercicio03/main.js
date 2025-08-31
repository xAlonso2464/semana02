// ejercicio03/main.js
const http = require('http');
const url = require('url');
const repo = require('./repository/studentsRepository'); // asegúrate de tener el repo con los campos del Word

// Helper: responder JSON
const json = (res, code, data) => {
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
};

// Helper: leer body JSON
const readBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('JSON inválido'));
      }
    });
  });

// Validación requerida por la guía (no crear sin estos 4)
const validateCreate = (s) => {
  const errors = [];
  if (!s.name) errors.push('name requerido');
  if (!s.email) errors.push('email requerido');
  if (!s.course) errors.push('course requerido');
  if (!s.phone) errors.push('phone requerido');
  return errors;
};

const server = http.createServer(async (req, res) => {
  // Manejo de preflight CORS
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  const { pathname } = url.parse(req.url, true);
  const [ , base, idRaw ] = pathname.split('/'); // e.g., /students/3
  const id = Number(idRaw);

  // =============================
  // CRUD: /students
  // =============================
  if (base === 'students') {
    // GET /students
    if (req.method === 'GET' && !id) {
      return json(res, 200, repo.findAll());
    }

    // GET /students/:id
    if (req.method === 'GET' && id) {
      const found = repo.findById(id);
      return found ? json(res, 200, found) : json(res, 404, { error: 'Not found' });
    }

    // POST /students (crear)  — valida name, email, course, phone
    if (req.method === 'POST' && !id) {
      try {
        const body = await readBody(req);
        const errors = validateCreate(body);
        if (errors.length) return json(res, 400, { errors });
        const created = repo.create(body);
        return json(res, 201, created);
      } catch (e) {
        return json(res, 400, { error: e.message });
      }
    }

    // PUT /students/:id (actualizar cualquier campo)
    if (req.method === 'PUT' && id) {
      try {
        const body = await readBody(req);
        const updated = repo.update(id, body);
        return updated ? json(res, 200, updated) : json(res, 404, { error: 'Not found' });
      } catch (e) {
        return json(res, 400, { error: e.message });
      }
    }

    // DELETE /students/:id
    if (req.method === 'DELETE' && id) {
      const ok = repo.remove(id);
      return ok ? json(res, 204, {}) : json(res, 404, { error: 'Not found' });
    }
  }

  // =============================
  // Endpoints adicionales 3.7
  // =============================

  // POST /ListByStatus  -> { "status": "Activo" }
  if (pathname === '/ListByStatus' && req.method === 'POST') {
    try {
      const { status } = await readBody(req);
      if (!status) return json(res, 400, { error: 'status requerido' });
      const result = repo.listByStatus(status);
      return json(res, 200, result);
    } catch (e) {
      return json(res, 400, { error: e.message });
    }
  }

  // POST /ListByGrade   -> { "min": 16 }
  // Filtra por "grade" (nota), no GPA.
  if (pathname === '/ListByGrade' && req.method === 'POST') {
    try {
      const { min } = await readBody(req);
      if (min === undefined) return json(res, 400, { error: 'min requerido' });
      const result = repo.listByGrade(min);
      return json(res, 200, result);
    } catch (e) {
      return json(res, 400, { error: e.message });
    }
  }

  // Ruta no encontrada
  return json(res, 404, { error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 4000; // ← puerto pedido por la guía
server.listen(PORT, () => console.log(`✅ API REST: http://localhost:${PORT}`));
