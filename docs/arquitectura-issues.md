# Arquitectura y Mapeo de Código por Issue (HU-01 a HU-10)

Este documento describe qué implementa cada módulo del proyecto y cómo se relaciona con las 10 historias de usuario definidas en `.github/ISSUE_TEMPLATE/`.

## Estructura General

- `src/db/store.js`: Almacén central de datos (`DataStore`) con datos iniciales de prueba (usuarios de los 4 roles, cursos, grupos, calificaciones, asistencias, solicitudes y notificaciones).
- `src/utils/auth-token.js`: Hash seguro de contraseñas (`scrypt`) y firma/verificación de tokens de sesión HMAC-SHA256.
- `src/utils/http.js`: Manejo uniforme de errores (`AppError`), lectura de JSON, respuestas HTTP y guardia de roles (`requireRole`).
- `src/server.js`: Servidor HTTP que conecta cada ruta `/api/huXX/...` con su módulo correspondiente y sirve la interfaz web en `public/`.
- `public/`: Interfaz web interactiva (`index.html`, `styles.css`, `app.js`) para probar todas las HU por rol.

---

## Detalle por Historia de Usuario

| Issue | Rol | Prioridad | Módulo de Código | Pruebas | Rama sugerida |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **HU-01 Iniciar sesión** | Usuario registrado | Alta | `src/modules/hu01-auth.js` | `tests/hu01-auth.test.js` | `feature/hu-01-iniciar-sesion` |
| **HU-02 Consultar horario** | Estudiante | Alta | `src/modules/hu02-horario.js` | `tests/hu02-horario.test.js` | `feature/hu-02-consultar-horario` |
| **HU-03 Consultar calificaciones** | Estudiante | Alta | `src/modules/hu03-calificaciones-estudiante.js` | `tests/hu03-calificaciones-estudiante.test.js` | `feature/hu-03-consultar-calificaciones` |
| **HU-04 Solicitar supletorio o habilitación** | Estudiante | Alta | `src/modules/hu04-solicitudes-estudiante.js` | `tests/hu04-solicitudes-estudiante.test.js` | `feature/hu-04-solicitar-supletorio-o-habilitacion` |
| **HU-05 Registrar asistencia** | Docente | Alta | `src/modules/hu05-asistencia.js` | `tests/hu05-asistencia.test.js` | `feature/hu-05-registrar-asistencia` |
| **HU-06 Registrar calificaciones** | Docente | Alta | `src/modules/hu06-calificaciones-docente.js` | `tests/hu06-calificaciones-docente.test.js` | `feature/hu-06-registrar-calificaciones` |
| **HU-07 Gestionar solicitudes** | Coordinador | Alta | `src/modules/hu07-gestion-solicitudes.js` | `tests/hu07-gestion-solicitudes.test.js` | `feature/hu-07-gestionar-solicitudes` |
| **HU-08 Gestionar cursos y grupos** | Coordinador | Media | `src/modules/hu08-cursos-grupos.js` | `tests/hu08-cursos-grupos.test.js` | `feature/hu-08-gestionar-cursos-y-grupos` |
| **HU-09 Gestionar usuarios y roles** | Administrador | Alta | `src/modules/hu09-usuarios-roles.js` | `tests/hu09-usuarios-roles.test.js` | `feature/hu-09-gestionar-usuarios-y-roles` |
| **HU-10 Recibir notificaciones** | Usuario del sistema | Media | `src/modules/hu10-notificaciones.js` | `tests/hu10-notificaciones.test.js` | `feature/hu-10-recibir-notificaciones` |

## Cómo ejecutarlo

```bash
# Ejecutar todas las pruebas unitarias y de integración
npm test

# Iniciar el servidor web en http://localhost:3000
npm start
```
