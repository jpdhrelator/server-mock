# Mock API · Cursos y Alumnos

Servidor **backend con Express** que expone una API de práctica con **cursos** y **alumnos**.
Pensado para que los alumnos practiquen el consumo de APIs con `fetch`, `async/await` y **autenticación por `x-api-key`**.

- **10 cursos** · **10 alumnos por curso** · **100 alumnos** en total.
- Datos mock generados de forma determinista (siempre son los mismos → el alumno `#1` siempre es la misma persona).
- Protegido con `x-api-key`.

---

## ⚠️ Importante: GitHub Pages NO sirve para este proyecto

GitHub Pages solo publica **archivos estáticos** (HTML, CSS, JS de navegador). **No ejecuta Node.js**, así que **no puede correr un servidor Express** ni validar el header `x-api-key`.

Para tener este backend online con una URL pública, usa una plataforma que sí ejecute Node. La más simple y gratuita es **Render** (ver más abajo). También funciona en Railway, Cyclic o Fly.io.

---

## Autenticación

Todas las rutas bajo `/api` requieren el header:

```
x-api-key: f298793d-7c0b-42c9-be21-e6ab00934f5d
```

Si falta o es incorrecta, la API responde `401`.

---

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Info del API (sin api-key) — sirve para ver que está vivo |
| `GET` | `/api/cursos` | Listado de los 10 cursos (id, nombre, cantidad de alumnos) |
| `GET` | `/api/cursos/:id` | Un curso con sus 10 alumnos |
| `GET` | `/api/cursos/:id/alumnos` | Solo los alumnos de ese curso |
| `GET` | `/api/alumnos` | Listado de los 100 alumnos |
| `GET` | `/api/alumnos/:id` | Un alumno por su id |

### Estructura de los datos

```jsonc
// Curso
{ "id": 1, "nombre": "Introducción a la Programación", "alumnos": [ ...10 alumnos... ] }

// Alumno
{ "id": 1, "nombre": "Sofía", "apellido": "González", "edad": 18, "cursoId": 1, "cursoNombre": "Introducción a la Programación" }
```

---

## Correr en local

Necesitas [Node.js 18+](https://nodejs.org/) instalado.

```bash
npm install     # instala express y cors
npm start       # levanta el servidor en http://localhost:3000
```

Prueba rápida (en otra terminal):

```bash
# Sin api-key → 401
curl http://localhost:3000/api/cursos

# Con api-key → funciona
curl -H "x-api-key: f298793d-7c0b-42c9-be21-e6ab00934f5d" http://localhost:3000/api/cursos
```

---

## Subir a GitHub y desplegar en Render (URL pública)

### 1. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "feat: mock API de cursos y alumnos con Express"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mock-api-alumnos.git
git push -u origin main
```

### 2. Desplegar en Render (gratis)

1. Entra a [render.com](https://render.com) y crea una cuenta (puedes usar tu cuenta de GitHub).
2. **New +** → **Web Service** → conecta tu repositorio `mock-api-alumnos`.
3. Render detecta que es Node. Configura:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. **Create Web Service**. En un par de minutos tendrás una URL pública tipo:
   `https://mock-api-alumnos.onrender.com`

> El plan gratuito de Render "duerme" el servicio tras un rato de inactividad; la primera petición después de dormir puede tardar ~30 segundos en responder. Es normal y suficiente para practicar.

Una vez desplegado, los alumnos se conectan a tu URL pública, por ejemplo:
`https://mock-api-alumnos.onrender.com/api/cursos`

---

## Cómo consumen los alumnos esta API (ejemplo con fetch)

```js
const API = 'https://TU-SERVICIO.onrender.com'; // o http://localhost:3000 en local
const API_KEY = 'f298793d-7c0b-42c9-be21-e6ab00934f5d';

async function obtenerCursos() {
  const resp = await fetch(`${API}/api/cursos`, {
    headers: { 'x-api-key': API_KEY }
  });
  if (!resp.ok) throw new Error('Error ' + resp.status);
  const cursos = await resp.json();
  console.log(cursos);
}

obtenerCursos();
```
