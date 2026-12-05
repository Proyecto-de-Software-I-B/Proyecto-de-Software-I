---
name: "HU-03: Consultar calificaciones"
about: "Permitir al estudiante consultar sus calificaciones registradas por asignatura."
title: "[HU-03] Consultar calificaciones"
labels: ["historia-de-usuario", "prioridad-alta", "estudiante"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-03 |
| **Título** | Consultar calificaciones |
| **Rol** | Estudiante |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** estudiante  
**Quiero** consultar mis calificaciones por curso y período académico  
**Para** hacer seguimiento a mi rendimiento académico y conocer mi nota acumulada o definitiva.

## Criterios de Aceptación

- [ ] El estudiante autenticado puede visualizar el listado de sus cursos y las calificaciones registradas en cada uno.
- [ ] Se muestra el detalle de las evaluaciones/cortes registrados y el promedio o nota definitiva calculada.
- [ ] El estudiante solo puede consultar sus propias calificaciones.
- [ ] Cuando un curso aún no tiene calificaciones registradas, se indica claramente el estado pendiente.

## Tareas Técnicas

- [ ] Implementar el endpoint/servicio para obtener calificaciones del estudiante autenticado.
- [ ] Desarrollar la vista de consulta de calificaciones con desglose por curso y corte.
- [ ] Garantizar el control de acceso para evitar la consulta de notas de otros estudiantes.
- [ ] Añadir pruebas unitarias y de autorización.
