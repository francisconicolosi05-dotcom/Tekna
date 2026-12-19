# Tekna

Plataforma de estudio por materias para educación técnica: desafío diario y semanal, camino de unidades, bibliografía, juegos y laboratorios. Funciona en celular y PC, se instala como app y sigue andando sin señal.

## Qué hay en cada archivo

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa |
| `materias/catalogo.js` | Nombre de la plataforma y lista de materias del inicio |
| `materias/pt1.js`, `lt2.js`, … | Contenido de cada materia (unidades, preguntas, bibliografía, laboratorios) |
| `laboratorios/` | Laboratorios interactivos que se abren desde cada materia |
| `servidor.js` | Conexión con Supabase (cuentas, cursos, progreso, contenido editado) |
| `supabase/esquema.sql` | Tablas y reglas de seguridad del servidor |
| `manifest.webmanifest`, `sw.js`, `icons/` | Instalación como app y uso sin señal |

## Cuentas

- **Alumnos:** clave del curso (6 caracteres, la genera el sistema) + usuario + PIN de 6 números.
- **Docentes:** email y contraseña. Para registrarse piden la clave de docente guardada en la tabla `config`.
- **Probar sin cuenta:** todo queda en el dispositivo.

## Al publicar cambios

Subí el número de `VERSION` en `sw.js` para que los dispositivos instalados bajen la versión nueva.
