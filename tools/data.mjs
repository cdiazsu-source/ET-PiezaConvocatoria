// Datos de la convocatoria: única fuente de verdad para todas las piezas.
export const meta = {
  tipo: 'Pregrado',
  facultad: 'Facultad de Ciencias Económicas',
  universidad: 'Universidad Nacional de Colombia',
  estado: 'Abierta',
  correo: 'uniic_bog@unal.edu.co',
  cierreFecha: '18/1/2027',
  cierreHora: '2:00:00 p. m.',
};

export const convocatorias = [
  { codigo: '2026-C2438', nombre: 'Estudiante Auxiliar Junior General', programa: 'Estudiantes de pregrado de las facultades de Ciencias Económicas o Ciencias de la Universidad Nacional de Colombia.' },
  { codigo: '2026-C2437', nombre: 'Estudiante Auxiliar Junior Desarrollo', programa: 'Estudiante de pregrado en Ingeniería de Sistemas y Computación de la Universidad Nacional de Colombia.' },
  { codigo: '2026-C2436', nombre: 'Estudiante Auxiliar Junior - Artes', programa: 'Estudiante de pregrado de la Facultad de Artes de la Universidad Nacional de Colombia, preferiblemente diseño.' },
  { codigo: '2026-C2435', nombre: 'Estudiante Auxiliar Máster Desarrollo', programa: 'Estudiante de pregrado en Ingeniería de Sistemas y Computación de la Universidad Nacional de Colombia.' },
  { codigo: '2026-C2434', nombre: 'Estudiante Auxiliar Máster Académico', programa: 'Estudiantes de pregrado de las facultades de Ciencias Económicas o Ciencias de la Universidad Nacional de Colombia.' },
  { codigo: '2026-C2433', nombre: 'Estudiante Auxiliar Líder de desarrollo', programa: 'Estudiante de pregrado en Ingeniería de Sistemas y Computación de la Universidad Nacional de Colombia.' },
  { codigo: '2026-C2432', nombre: 'Estudiante Auxiliar Coordinación', programa: 'Estudiante de Contaduría Pública de la Universidad Nacional de Colombia.' },
];

export const formatos = {
  feed: { w: 1080, h: 1350, etiqueta: 'Feed / póster' },
  historia: { w: 1080, h: 1920, etiqueta: 'Historia / cartel' },
};
