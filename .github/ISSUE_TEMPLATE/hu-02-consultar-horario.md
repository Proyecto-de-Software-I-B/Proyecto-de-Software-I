---
name: "HU-02: Consultar horario"
about: "Permitir al estudiante consultar su horario académico actual."
title: "[HU-02] Consultar horario"
labels: ["historia-de-usuario", "prioridad-alta", "estudiante"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-02 |
| **Título** | Consultar horario |
| **Rol** | Estudiante |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** estudiante  
**Quiero** consultar mi horario de clases asignado  
**Para** conocer los días, horas, asignaturas, grupos y aulas/modalidad en los que debo asistir.

## Criterios de Aceptación

- [ ] El estudiante autenticado puede acceder a la sección de horario desde su panel principal.
- [ ] Se muestran únicamente las asignaturas y grupos en los que el estudiante está matriculado en el período vigente.
- [ ] Cada bloque del horario incluye nombre del curso, grupo, día, hora de inicio y fin, docente y aula o enlace/modalidad.
- [ ] Si el estudiante no tiene cursos asignados en el período actual, se muestra un mensaje informativo.

## Tareas Técnicas

- [ ] Implementar la consulta de horario filtrado por estudiante y período académico.
- [ ] Diseñar la vista de horario (tabla o calendario semanal).
- [ ] Validar el acceso exclusivo para usuarios autenticados con rol Estudiante.
- [ ] Agregar pruebas para verificar la correcta visualización y el caso sin asignaturas.
