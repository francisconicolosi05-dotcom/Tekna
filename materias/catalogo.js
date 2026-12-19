/* =====================================================================
   CATÁLOGO DE MATERIAS
   Todas las materias que muestra el inicio, en orden.
   - Las que ya tienen su archivo en /materias (por ejemplo pt1.js) se abren.
   - Las demás aparecen como "Próximamente" hasta que se cargue su contenido.
   ciclo: 'basico' (estilo claro) o 'superior' (estilo oscuro)
   ===================================================================== */

/* Nombre de la plataforma (aparece arriba, en la pestaña y al compartir) */
window.APP_NOMBRE = 'Tekna';

window.CATALOGO = [
  { id: 'pt1', nombre: 'Procedimientos Técnicos I', ciclo: 'basico', anio: '1.er año', ic: 'trowel' },
  { id: 'lt2', nombre: 'Lenguajes Tecnológicos II', ciclo: 'basico', anio: '2.º año', ic: 'plan' },
  { id: 'ppis', nombre: 'Proyecto y Práctica de las Instalaciones Sanitarias', ciclo: 'superior', anio: '6.º año · Taller', ic: 'pipe' },
  { id: 'isg', nombre: 'Instalaciones Sanitarias y Gas', ciclo: 'superior', anio: '6.º año · Aula', ic: 'drop' }
];
