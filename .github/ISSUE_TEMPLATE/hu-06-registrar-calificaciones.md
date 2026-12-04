---
name: "HU-06: Registrar calificaciones"
about: "Permitir al docente ingresar y actualizar las calificaciones de sus estudiantes."
title: "[HU-06] Registrar calificaciones"
labels: ["historia-de-usuario", "prioridad-alta", "docente"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-06 |
| **Título** | Registrar calificaciones |
| **Rol** | Docente |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** docente  
**Quiero** registrar y actualizar las calificaciones de los estudiantes en mis grupos asignados  
**Para** mantener actualizadas las notas académicas de cada evaluación o corte.

## Criterios de Aceptación

- [ ] El docente puede seleccionar uno de sus grupos asignados y la evaluación o corte correspondiente.
- [ ] El sistema valida que las calificaciones ingresadas estén dentro del rango numérico permitido (por ejemplo, de 0.0 a 5.0).
- [ ] Al guardar, las calificaciones quedan persistidas y disponibles para consulta del estudiante.
- [ ] Un docente no puede registrar ni modificar calificaciones de grupos que no tenga asignados.

## Tareas Técnicas

- [ ] Implementar endpoints/servicios para guardar y editar calificaciones con validación de rango y permisos.
- [ ] Crear la interfaz de carga/edición de notas por grupo y corte.
- [ ] Recalcular automáticamente promedios o nota acumulada si aplica.
- [ ] Escribir pruebas unitarias de validación de rango y autorización docente.
