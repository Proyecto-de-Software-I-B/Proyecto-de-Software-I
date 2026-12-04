---
name: "HU-09: Gestionar usuarios y roles"
about: "Permitir al administrador crear, editar, activar/desactivar usuarios y asignar roles."
title: "[HU-09] Gestionar usuarios y roles"
labels: ["historia-de-usuario", "prioridad-alta", "administrador"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-09 |
| **Título** | Gestionar usuarios y roles |
| **Rol** | Administrador |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** administrador  
**Quiero** crear, consultar, modificar, activar o desactivar usuarios y asignar sus roles  
**Para** controlar el acceso y los permisos de cada persona dentro de la plataforma.

## Criterios de Aceptación

- [ ] El administrador puede listar y buscar usuarios registrados por nombre, correo o rol.
- [ ] El sistema permite crear nuevos usuarios asignándoles un rol (`Estudiante`, `Docente`, `Coordinador` o `Administrador`).
- [ ] El administrador puede editar datos básicos del usuario, cambiar su rol y activar o desactivar su cuenta.
- [ ] El sistema impide registrar correos electrónicos duplicados y restringe esta funcionalidad únicamente al rol Administrador.

## Tareas Técnicas

- [ ] Implementar endpoints CRUD de usuarios y gestión de roles/estado con autorización de Administrador.
- [ ] Asegurar el cifrado seguro de contraseñas al crear o restablecer usuarios.
- [ ] Construir la vista de administración de usuarios y roles.
- [ ] Agregar pruebas de permisos, unicidad de correo y cambio de rol/estado.
