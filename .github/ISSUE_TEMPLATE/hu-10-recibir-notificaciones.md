---
name: "HU-10: Recibir notificaciones"
about: "Permitir a los usuarios recibir y consultar notificaciones sobre eventos relevantes del sistema."
title: "[HU-10] Recibir notificaciones"
labels: ["historia-de-usuario", "prioridad-media", "notificaciones"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-10 |
| **Título** | Recibir notificaciones |
| **Rol** | Usuario del sistema |
| **Prioridad** | Media |

## Historia de Usuario

**Como** usuario del sistema  
**Quiero** recibir notificaciones sobre eventos importantes relacionados con mi cuenta y actividad académica  
**Para** mantenerme informado oportunamente sobre cambios en solicitudes, calificaciones o asignaciones.

## Criterios de Aceptación

- [ ] El sistema genera notificaciones ante eventos clave (por ejemplo: cambio de estado de una solicitud, registro/actualización de calificaciones o cambios en cursos/horarios).
- [ ] El usuario autenticado visualiza un listado o bandeja de notificaciones ordenada de la más reciente a la más antigua, indicando cuáles están sin leer.
- [ ] El usuario puede marcar notificaciones individuales o todas como leídas.
- [ ] Cada usuario solo puede acceder a sus propias notificaciones.

## Tareas Técnicas

- [ ] Diseñar el modelo y servicio de creación/entrega de notificaciones por usuario.
- [ ] Integrar la generación de notificaciones con los módulos correspondientes (solicitudes, calificaciones, cursos).
- [ ] Implementar el componente de bandeja/campana de notificaciones en la interfaz.
- [ ] Agregar pruebas unitarias para creación, listado y marcado como leída.
