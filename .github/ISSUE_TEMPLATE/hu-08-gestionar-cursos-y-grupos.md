---
name: "HU-08: Gestionar cursos y grupos"
about: "Permitir al coordinador crear, editar y administrar cursos, grupos y asignaciones."
title: "[HU-08] Gestionar cursos y grupos"
labels: ["historia-de-usuario", "prioridad-media", "coordinador"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-08 |
| **Título** | Gestionar cursos y grupos |
| **Rol** | Coordinador |
| **Prioridad** | Media |

## Historia de Usuario

**Como** coordinador  
**Quiero** crear, editar y administrar cursos, grupos, horarios y asignación de docentes/estudiantes  
**Para** organizar la oferta académica de cada período de manera estructurada.

## Criterios de Aceptación

- [ ] El coordinador puede crear, consultar, editar y desactivar/eliminar cursos (código, nombre, créditos/descripción).
- [ ] El coordinador puede crear y gestionar grupos asociados a un curso, definiendo horario, aula/modalidad, cupo y docente asignado.
- [ ] El sistema valida que no existan códigos de curso o identificadores de grupo duplicados en el mismo período.
- [ ] Se pueden inscribir o desasignar estudiantes en un grupo respetando los cupos configurados.

## Tareas Técnicas

- [ ] Diseñar modelos y endpoints CRUD para cursos, grupos e inscripciones.
- [ ] Implementar validaciones de unicidad, cupos y cruce básico de horarios.
- [ ] Desarrollar la interfaz administrativa de cursos y grupos para el Coordinador.
- [ ] Escribir pruebas de CRUD y validaciones de negocio.
