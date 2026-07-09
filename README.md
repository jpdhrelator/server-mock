# Mock API · Cursos y Alumnos

Servidor **backend con Express** que expone una API de práctica con **cursos** y **alumnos**.
Pensado para que los alumnos practiquen el consumo de APIs con `fetch`, `async/await` y **autenticación por `x-api-key`**.

- **10 cursos** · **10 alumnos por curso** · **100 alumnos** en total.
- Datos mock generados de forma determinista (siempre son los mismos → el alumno `#1` siempre es la misma persona).
- Solo lectura (`GET`) y protegido con `x-api-key`.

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
| `GET` | `/docs` | Documentación HTML del API (sin api-key) |
| `GET` | `/api/cursos` | Listado de los 10 cursos (id, nombre, cantidad de alumnos) |
| `POST` | `/api/cursos` | Crea un curso. Body: `{ nombre }`. Devuelve `201` o `400` |
| `GET` | `/api/cursos/:id` | Un curso con sus 10 alumnos |
| `GET` | `/api/cursos/:id/alumnos` | Solo los alumnos de ese curso |
| `GET` | `/api/alumnos` | Listado de los 100 alumnos |
| `POST` | `/api/alumnos` | Crea un alumno. Body: `{ nombre, apellido, edad, cursoId }`. Devuelve `201`, `400` o `404` |
| `GET` | `/api/alumnos/:id` | Un alumno por su id |

> 💡 Abre `http://localhost:4100/docs` en el navegador para ver la documentación visual con ejemplos y un probador en vivo.

### Estructura de los datos

```jsonc
// Curso
{ "id": 1, "nombre": "Introducción a la Programación", "alumnos": [ ...10 alumnos... ] }

// Alumno
{ "id": 1, "nombre": "Sofía", "apellido": "González", "edad": 18, "cursoId": 1, "cursoNombre": "Introducción a la Programación" }
```

---

## Documentación visual (`/docs`)

Con el servidor corriendo, abre en el navegador:

```
http://localhost:4100/docs
```

Es una página HTML (servida por Express desde la carpeta `public/`, **sin api-key**) que incluye:

- La lista completa de endpoints, marcando cuáles requieren `x-api-key` y cuáles no.
- Los modelos de datos (`Curso` y `Alumno`) con sus tipos.
- Ejemplos de `fetch` para cada caso: `GET`, `POST`, manejo de `404` y de `401`.
- Un **probador en vivo**: eliges un endpoint, presionas un botón y ves la respuesta real del servidor (la api-key ya va incluida en el header).

Es la forma más rápida de entender y probar la API sin escribir código.

---

## Correr en local

Necesitas [Node.js 18+](https://nodejs.org/) instalado.

### Instalar Node.js en Windows (paso a paso)

Si nunca instalaste Node en Windows, sigue estos pasos:

1. **Descarga el instalador.** Ve a [nodejs.org](https://nodejs.org/) y baja la versión **LTS** (la recomendada, el botón de la izquierda). Es un archivo `.msi` (por ejemplo `node-v20.x.x-x64.msi`).
2. **Ejecuta el instalador.** Doble clic al `.msi` y sigue el asistente:
   - Acepta los términos de licencia → **Next**.
   - Deja la carpeta de instalación por defecto → **Next**.
   - En la pantalla de componentes, **deja todo como viene** (incluye `npm`, que es lo que vas a usar) → **Next**.
   - Si aparece la casilla **"Automatically install the necessary tools..."**, puedes dejarla **desmarcada**; para este proyecto no hace falta.
   - **Install** → si Windows pide permisos de administrador, acepta.
3. **Cierra y vuelve a abrir la terminal.** Esto es clave: si tenías una terminal abierta, el `PATH` todavía no conoce Node. Abre una **nueva** ventana de **PowerShell** o **CMD** (busca "PowerShell" en el menú Inicio).
4. **Verifica que quedó instalado.** Escribe estos dos comandos:

   ```powershell
   node --version    # debería mostrar algo como v20.11.0
   npm --version     # debería mostrar algo como 10.2.4
   ```

   Si ves los números de versión, **está listo**. Si sale *"'node' no se reconoce como un comando..."*, cierra TODAS las terminales, abre una nueva y vuelve a probar; si sigue fallando, reinicia el equipo (el `PATH` se refresca al reiniciar).

> **Terminal recomendada:** PowerShell (viene con Windows). Para moverte a la carpeta del proyecto usa `cd`, por ejemplo:
> `cd C:\Users\TuUsuario\Documents\mock-api-alumnos`

### Levantar el servidor

Ya con Node instalado, ubícate en la carpeta del proyecto y ejecuta:

```bash
npm install     # instala express y cors
npm start       # levanta el servidor en http://localhost:4100
```

Prueba rápida (en otra terminal):

```bash
# Sin api-key → 401
curl http://localhost:4100/api/cursos

# Con api-key → funciona
curl -H "x-api-key: f298793d-7c0b-42c9-be21-e6ab00934f5d" http://localhost:4100/api/cursos
```

> **En Windows / PowerShell:** el comando `curl` está aliaseado a `Invoke-WebRequest` y usa otra sintaxis. Usa `curl.exe` (con el `.exe`) para forzar el `curl` real:
> `curl.exe -H "x-api-key: f298793d-7c0b-42c9-be21-e6ab00934f5d" http://localhost:4100/api/cursos`
> O más simple: abre `http://localhost:4100` directamente en el navegador para ver que el server está vivo.

---

## Cómo consumen los alumnos esta API (ejemplo con fetch)

```js
const API = 'http://localhost:4100';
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

### Crear un curso (POST)

```js
const resp = await fetch(`${API}/api/cursos`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json', // obligatorio al enviar JSON
    'x-api-key': API_KEY
  },
  body: JSON.stringify({ nombre: 'Astro y SSR' })
});
const curso = await resp.json(); // { id: 11, nombre: 'Astro y SSR', alumnos: [] }
```

### Crear un alumno (POST)

```js
const resp = await fetch(`${API}/api/alumnos`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY
  },
  body: JSON.stringify({
    nombre: 'Ada',
    apellido: 'Lovelace',
    edad: 28,
    cursoId: 1 // debe existir, si no → 404
  })
});
const alumno = await resp.json();
```
# server-mock
