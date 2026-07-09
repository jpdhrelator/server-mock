// ────────────────────────────────────────────────────────────────
//  MOCK API — Cursos y Alumnos
//  Servidor de práctica para consumir APIs con fetch + x-api-key
// ────────────────────────────────────────────────────────────────

const express = require('express');
const cors = require('cors');
const path = require('path');
const { cursos, alumnos } = require('./data');

const app = express();
const PORT = 4100;

// La API key que los alumnos deben enviar en el header x-api-key
const API_KEY = 'f298793d-7c0b-42c9-be21-e6ab00934f5d';

// CORS abierto: los alumnos consumirán esta API desde sus propias páginas.
// Se exponen los headers necesarios para que el navegador permita x-api-key.
app.use(cors({
  origin: '*',
  allowedHeaders: ['Content-Type', 'x-api-key']
}));
app.use(express.json());

// Archivos estáticos (documentación HTML). NO requieren api-key.
app.use(express.static(path.join(__dirname, 'public')));

// ─── Documentación HTML del API (NO requiere api-key) ────────────
app.get('/docs', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'docs.html'));
});

// ─── Endpoint raíz: info del API (NO requiere api-key) ───────────
// Sirve para comprobar que el servidor está vivo y ver la documentación.
app.get('/', (req, res) => {
  res.json({
    nombre: 'Mock API · Cursos y Alumnos',
    descripcion: 'Servidor de práctica para consumir APIs con fetch y x-api-key.',
    documentacion: 'Abre http://localhost:4100/docs en el navegador',
    autenticacion: 'Envía el header  x-api-key  en cada petición a /api',
    endpoints: {
      'GET /api/cursos': 'Listado de los 10 cursos',
      'GET /api/cursos/:id': 'Un curso con sus 10 alumnos',
      'GET /api/cursos/:id/alumnos': 'Alumnos de un curso',
      'GET /api/alumnos': 'Listado de los 100 alumnos',
      'GET /api/alumnos/:id': 'Un alumno por su id'
    },
    totales: { cursos: cursos.length, alumnos: alumnos.length }
  });
});

// ─── Middleware de autenticación por API key ─────────────────────
// Protege todo lo que cuelga de /api
app.use('/api', (req, res, next) => {
  const key = req.header('x-api-key');
  if (key !== API_KEY) {
    return res.status(401).json({
      error: 'API key inválida o ausente. Envía el header x-api-key con tu petición.'
    });
  }
  next();
});

// ─── GET /api/cursos — listado de cursos (con conteo de alumnos) ─
app.get('/api/cursos', (req, res) => {
  const lista = cursos.map(c => ({
    id: c.id,
    nombre: c.nombre,
    cantidadAlumnos: c.alumnos.length
  }));
  res.json(lista);
});

// ─── GET /api/cursos/:id — un curso con sus alumnos ─────────────
app.get('/api/cursos/:id', (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find(c => c.id === id);
  if (!curso) {
    return res.status(404).json({ error: `No existe el curso con id ${req.params.id}` });
  }
  res.json(curso);
});

// ─── GET /api/cursos/:id/alumnos — alumnos de un curso ──────────
app.get('/api/cursos/:id/alumnos', (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find(c => c.id === id);
  if (!curso) {
    return res.status(404).json({ error: `No existe el curso con id ${req.params.id}` });
  }
  res.json(curso.alumnos);
});

// ─── GET /api/alumnos — listado de los 100 alumnos ──────────────
app.get('/api/alumnos', (req, res) => {
  res.json(alumnos);
});

// ─── GET /api/alumnos/:id — un alumno por su id ─────────────────
app.get('/api/alumnos/:id', (req, res) => {
  const id = Number(req.params.id);
  const alumno = alumnos.find(a => a.id === id);
  if (!alumno) {
    return res.status(404).json({ error: `No existe el alumno con id ${req.params.id}` });
  }
  res.json(alumno);
});

// ─── 404 para cualquier otra ruta ───────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Arranca el servidor local en el puerto 4100.
app.listen(PORT, () => {
  console.log(`Mock API corriendo en http://localhost:${PORT}`);
});
