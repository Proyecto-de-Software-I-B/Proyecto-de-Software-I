import { ROLES } from '../db/store.js';
import { AppError, requireRole } from '../utils/http.js';
import { crearNotificacion } from './hu10-notificaciones.js';

export const ESTADOS_RESOLUCION = Object.freeze(['Aprobada', 'Rechazada']);

/**
 * HU-07: Lista las solicitudes académicas para el coordinador, con filtros opcionales.
 */
export function listarSolicitudesCoordinador(store, usuario, { estado = '', tipo = '' } = {}) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  return store.data.solicitudes
    .filter((s) => (!estado || s.estado === estado) && (!tipo || s.tipo === tipo))
    .map((s) => {
      const estudiante = store.data.usuarios.find((u) => u.id === s.estudianteId);
      const curso = store.data.cursos.find((c) => c.id === s.cursoId);
      return {
        ...s,
        estudianteNombre: estudiante ? estudiante.nombre : 'Estudiante',
        estudianteCorreo: estudiante ? estudiante.correo : '',
        cursoCodigo: curso ? curso.codigo : 'N/A',
        cursoNombre: curso ? curso.nombre : 'Curso',
      };
    })
    .sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
}

/**
 * HU-07: Aprueba o rechaza una solicitud pendiente y notifica al estudiante.
 */
export function resolverSolicitud(
  store,
  usuario,
  { solicitudId, estado, observacion = '' }
) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  if (!ESTADOS_RESOLUCION.includes(estado)) {
    throw new AppError(
      400,
      `Estado inválido. El coordinador solo puede asignar: ${ESTADOS_RESOLUCION.join(', ')}.`
    );
  }

  const solicitud = store.data.solicitudes.find((s) => s.id === solicitudId);
  if (!solicitud) {
    throw new AppError(404, 'La solicitud indicada no existe.');
  }

  if (solicitud.estado !== 'Pendiente') {
    throw new AppError(409, `La solicitud ya fue resuelta anteriormente con estado "${solicitud.estado}".`);
  }

  const observacionLimpia = String(observacion || '').trim();
  if (estado === 'Rechazada' && !observacionLimpia) {
    throw new AppError(400, 'Debe ingresar una observación al rechazar una solicitud.');
  }

  solicitud.estado = estado;
  solicitud.observacionCoordinador = observacionLimpia;
  solicitud.revisadoPor = usuario.id;
  solicitud.fechaRespuesta = new Date().toISOString();

  store.save();

  const curso = store.data.cursos.find((c) => c.id === solicitud.cursoId);
  crearNotificacion(store, {
    usuarioId: solicitud.estudianteId,
    titulo: `Solicitud de ${solicitud.tipo} ${estado.toLowerCase()}`,
    mensaje: `Tu solicitud para ${curso ? curso.nombre : 'la asignatura'} fue ${estado.toLowerCase()}.${
      observacionLimpia ? ` Observación: ${observacionLimpia}` : ''
    }`,
    tipo: 'solicitud',
  });

  return solicitud;
}
