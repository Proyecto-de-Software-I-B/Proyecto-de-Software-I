---
name: "HU-04: Solicitar supletorio o habilitación"
about: "Permitir al estudiante registrar solicitudes de examen supletorio o habilitación."
title: "[HU-04] Solicitar supletorio o habilitación"
labels: ["historia-de-usuario", "prioridad-alta", "estudiante"]
assignees: ''
---

## Información General

| Campo | Valor |
| :--- | :--- |
| **ID** | HU-04 |
| **Título** | Solicitar supletorio o habilitación |
| **Rol** | Estudiante |
| **Prioridad** | Alta |

## Historia de Usuario

**Como** estudiante  
**Quiero** enviar una solicitud de supletorio o habilitación para una asignatura  
**Para** gestionar formalmente la presentación de la evaluación extraordinaria correspondiente y consultar su estado.

## Criterios de Aceptación

- [ ] El estudiante puede seleccionar el tipo de solicitud (`Supletorio` o `Habilitación`), la asignatura correspondiente e ingresar la justificación/motivo.
- [ ] El sistema permite adjuntar soporte o evidencia si aplica y valida los campos obligatorios antes de guardar.
- [ ] Al enviarse, la solicitud queda registrada con estado inicial `Pendiente` y fecha de creación.
- [ ] El estudiante puede consultar el historial y estado actual (`Pendiente`, `Aprobada`, `Rechazada`) de sus solicitudes.

## Tareas Técnicas

- [ ] Crear el modelo y endpoint para registrar y listar solicitudes académicas del estudiante.
- [ ] Construir el formulario de creación de solicitud y la tabla de seguimiento de estado.
- [ ] Validar reglas básicas (usuario autenticado como estudiante, curso válido, campos requeridos).
- [ ] Escribir pruebas de creación y consulta de solicitudes.
