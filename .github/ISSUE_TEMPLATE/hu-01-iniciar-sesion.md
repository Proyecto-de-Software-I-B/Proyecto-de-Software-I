---
name: "HU-01: Iniciar sesión"
about: "Permitir a un usuario registrado autenticarse en el sistema."
title: "[HU-01] Iniciar sesión"
labels: ["historia-de-usuario", "prioridad-alta", "autenticacion"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-01 |
| **Título** | Iniciar sesión |
| **Rol** | Usuario registrado |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** usuario registrado  
**Quiero** iniciar sesión con mis credenciales (correo/usuario y contraseña)  
**Para** acceder de forma segura a las funcionalidades correspondientes a mi rol dentro del sistema.

## Criterios de Aceptación

- [ ] El sistema muestra un formulario de inicio de sesión con campos para usuario/correo y contraseña.
- [ ] Al ingresar credenciales válidas, el sistema autentica al usuario y lo redirige a la vista principal correspondiente a su rol (Estudiante, Docente, Coordinador o Administrador).
- [ ] Si las credenciales son inválidas o el usuario está inactivo, se muestra un mensaje de error claro sin revelar información sensible.
- [ ] Los campos obligatorios se validan antes de enviar la solicitud.
- [ ] La sesión se mantiene de forma segura (token/sesión) y permite cerrar sesión correctamente.

## Tareas Técnicas

- [ ] Diseñar e implementar la interfaz del formulario de inicio de sesión.
- [ ] Implementar el endpoint/servicio de autenticación y validación de credenciales.
- [ ] Configurar el manejo de sesión y redirección según el rol del usuario.
- [ ] Agregar pruebas unitarias y de integración para casos exitosos y fallidos.
