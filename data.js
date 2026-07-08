// ────────────────────────────────────────────────────────────────
//  DATOS MOCK — generados de forma determinista (siempre los mismos)
//  10 cursos · 10 alumnos por curso · 100 alumnos en total
// ────────────────────────────────────────────────────────────────

const nombres = [
  'Sofía', 'Mateo', 'Valentina', 'Benjamín', 'Isabella', 'Lucas', 'Emma',
  'Tomás', 'Martina', 'Agustín', 'Catalina', 'Vicente', 'Antonella',
  'Maximiliano', 'Florencia', 'Joaquín', 'Josefa', 'Santiago', 'Amanda',
  'Diego', 'Trinidad', 'Cristóbal', 'Emilia', 'Gabriel', 'Javiera',
  'Matías', 'Fernanda', 'Nicolás', 'Constanza', 'Ignacio'
];

const apellidos = [
  'González', 'Muñoz', 'Rojas', 'Díaz', 'Pérez', 'Soto', 'Contreras',
  'Silva', 'Martínez', 'Sepúlveda', 'Morales', 'Rodríguez', 'López',
  'Fuentes', 'Hernández', 'Torres', 'Araya', 'Flores', 'Espinoza',
  'Valenzuela', 'Castillo', 'Tapia', 'Reyes', 'Gutiérrez', 'Castro',
  'Vargas', 'Álvarez', 'Cortés', 'Vergara', 'Riquelme'
];

const nombresCursos = [
  'Introducción a la Programación',
  'HTML y CSS',
  'JavaScript Moderno',
  'React desde Cero',
  'Node.js y Express',
  'Bases de Datos SQL',
  'Python para Data Science',
  'Git y GitHub',
  'Consumo de APIs REST',
  'Testing y Buenas Prácticas'
];

const cursos = [];
const alumnos = [];

for (let c = 0; c < 10; c++) {
  const curso = {
    id: c + 1,
    nombre: nombresCursos[c],
    alumnos: []
  };

  for (let i = 0; i < 10; i++) {
    const idx = c * 10 + i; // 0..99

    const alumno = {
      id: idx + 1,
      nombre: nombres[idx % nombres.length],
      apellido: apellidos[(idx * 7) % apellidos.length],
      edad: 18 + ((idx * 13) % 25), // entre 18 y 42
      cursoId: curso.id,
      cursoNombre: curso.nombre
    };

    alumnos.push(alumno);
    curso.alumnos.push(alumno);
  }

  cursos.push(curso);
}

module.exports = { cursos, alumnos };
