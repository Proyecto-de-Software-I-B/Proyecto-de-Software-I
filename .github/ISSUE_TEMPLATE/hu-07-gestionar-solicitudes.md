---
name: "HU-07: Gestionar solicitudes"
about: "Permitir al coordinador revisar, aprobar o rechazar solicitudes académicas."
title: "[HU-07] Gestionar solicitudes"
labels: ["historia-de-usuario", "prioridad-alta", "coordinador"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-07 |
| **Título** | Gestionar solicitudes |
| **Rol** | Coordinador |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** coordinador  
**Quiero** revisar, aprobar o rechazar las solicitudes de supletorio y habilitación registradas por los estudiantes  
**Para** dar respuesta oportuna a los trámites académicos y mantener trazabilidad de cada decisión.

## Criterios de Aceptación

- [ ] El coordinador visualiza el listado de solicitudes con filtros por estado (`Pendiente`, `Aprobada`, `Rechazada`), tipo o fecha.
- [ ] Al abrir una solicitud, puede consultar el estudiante, la asignatura, el motivo y los soportes adjuntos.
- [ ] El coordinador puede cambiar el estado a `Aprobada` o `Rechazada`, registrando una observación o comentario de respuesta.
- [ ] Al resolver una solicitud, se registra la fecha de respuesta y el usuario coordinador responsable (y se dispara la notificación correspondiente si aplica).

## Tareas Técnicas

- [ ] Implementar endpoints para listar, filtrar y resolver solicitudes con cambio de estado.
- [ ] Construir el panel de gestión de solicitudes para el rol Coordinador.
- [ ] Validar el control de acceso exclusivo para Coordinador y transiciones válidas de estado.
- [ ] Agregar pruebas unitarias y de integración.
