import { ROLES } from '../db/store.js';
import { AppError, requireRole } from '../utils/http.js';

export const TIPOS_SOLICITUD = Object.freeze(['Supletorio', 'Habilitación']);

/**
 * HU-04: Registra una nueva solicitud de supletorio o habilitación para el estudiante autenticado.
 */
export function crearSolicitudEstudiante(store, usuario, { cursoId, tipo, motivo, soporte = '' }) {
  requireRole(usuario, [ROLES.ESTUDIANTE]);

  if (!TIPOS_SOLICITUD.includes(tipo)) {
    throw new AppError(
      400,
      `Tipo de solicitud inválido. Valores permitidos: ${TIPOS_SOLICITUD.join(', ')}.`
    );
  }

  const curso = store.data.cursos.find((c) => c.id === cursoId && c.activo);
  if (!curso) {
    throw new AppError(404, 'La asignatura seleccionada no existe o no está activa.');
  }

  const estaMatriculado = store.data.grupos.some(
    (g) => g.cursoId === cursoId && g.estudiantesIds.includes(usuario.id)
  );
  if (!estaMatriculado) {
    throw new AppError(403, 'Solo puedes enviar solicitudes para asignaturas en las que estás matriculado.');
  }

  const motivoLimpio = String(motivo || '').trim();
  if (motivoLimpio.length < 10) {
    throw new AppError(400, 'La justificación o motivo debe tener al menos 10 caracteres.');
  }

  const nuevaSolicitud = {
    id: store.nextId('sol'),
    estudianteId: usuario.id,
    cursoId: curso.id,
    tipo,
    motivo: motivoLimpio,
    soporte: String(soporte || '').trim(),
    estado: 'Pendiente',
    observacionCoordinador: '',
    revisadoPor: null,
    fechaCreacion: new Date().toISOString(),
    fechaRespuesta: null,
  };

  store.data.solicitudes.push(nuevaSolicitud);
  store.save();

  return {
    ...nuevaSolicitud,
    cursoNombre: curso.nombre,
    cursoCodigo: curso.codigo,
  };
}

/**
 * HU-04: Lista el historial de solicitudes enviadas por el estudiante autenticado.
 */
export function listarSolicitudesEstudiante(store, usuario) {
  requireRole(usuario, [ROLES.ESTUDIANTE]);

  return store.data.solicitudes
    .filter((s) => s.estudianteId === usuario.id)
    .map((s) => {
      const curso = store.data.cursos.find((c) => c.id === s.cursoId);
      return {
        ...s,
        cursoCodigo: curso ? curso.codigo : 'N/A',
        cursoNombre: curso ? curso.nombre : 'Curso no encontrado',
      };
    })
    .sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
}
