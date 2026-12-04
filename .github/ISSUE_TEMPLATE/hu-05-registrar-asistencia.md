---
name: "HU-05: Registrar asistencia"
about: "Permitir al docente registrar y actualizar la asistencia de sus estudiantes por sesión."
title: "[HU-05] Registrar asistencia"
labels: ["historia-de-usuario", "prioridad-alta", "docente"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-05 |
| **Título** | Registrar asistencia |
| **Rol** | Docente |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** docente  
**Quiero** registrar la asistencia de los estudiantes en mis cursos y grupos asignados  
**Para** llevar el control de asistencia por fecha/sesión de clase.

## Criterios de Aceptación

- [ ] El docente solo visualiza los cursos y grupos que tiene asignados.
- [ ] Al seleccionar un grupo y una fecha/sesión, se lista el conjunto de estudiantes matriculados para marcar su estado (`Presente`, `Ausente`, `Tardanza` o `Excusa`).
- [ ] El sistema guarda los registros de asistencia y permite actualizarlos si es necesario.
- [ ] Se muestra confirmación visual al guardar exitosamente y validación si ocurre algún error.

## Tareas Técnicas

- [ ] Implementar modelo y endpoints para consulta de estudiantes por grupo y registro de asistencia por fecha.
- [ ] Desarrollar la interfaz de toma de asistencia para el docente.
- [ ] Validar que el docente únicamente pueda registrar asistencia en sus propios grupos.
- [ ] Agregar pruebas unitarias y de integración.
