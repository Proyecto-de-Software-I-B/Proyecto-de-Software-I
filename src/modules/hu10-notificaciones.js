import { requireRole } from '../utils/http.js';
import { AppError } from '../utils/http.js';

/**
 * Helper interno reutilizable por otros módulos (HU-06, HU-07, HU-08) para emitir notificaciones.
 */
export function crearNotificacion(store, { usuarioId, titulo, mensaje, tipo = 'sistema' }) {
  const nueva = {
    id: store.nextId('not'),
    usuarioId,
    titulo: String(titulo || 'Notificación').trim(),
    mensaje: String(mensaje || '').trim(),
    tipo,
    leida: false,
    fechaCreacion: new Date().toISOString(),
  };

  store.data.notificaciones.push(nueva);
  store.save();
  return nueva;
}

/**
 * HU-10: Lista las notificaciones del usuario autenticado, ordenadas de la más reciente a la más antigua.
 */
export function listarNotificaciones(store, usuario, { soloNoLeidas = false } = {}) {
  requireRole(usuario);

  const propias = store.data.notificaciones
    .filter((n) => n.usuarioId === usuario.id)
    .sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));

  const totalNoLeidas = propias.filter((n) => !n.leida).length;
  const filtradas = soloNoLeidas ? propias.filter((n) => !n.leida) : propias;

  return {
    usuarioId: usuario.id,
    totalNoLeidas,
    notificaciones: filtradas,
  };
}

/**
 * HU-10: Marca una notificación individual como leída validando pertenencia al usuario.
 */
export function marcarNotificacionLeida(store, usuario, { notificacionId }) {
  requireRole(usuario);

  const notificacion = store.data.notificaciones.find((n) => n.id === notificacionId);
  if (!notificacion) {
    throw new AppError(404, 'La notificación indicada no existe.');
  }
  if (notificacion.usuarioId !== usuario.id) {
    throw new AppError(403, 'No puedes modificar notificaciones de otro usuario.');
  }

  notificacion.leida = true;
  store.save();
  return notificacion;
}

/**
 * HU-10: Marca todas las notificaciones del usuario autenticado como leídas.
 */
export function marcarTodasLeidas(store, usuario) {
  requireRole(usuario);

  let actualizadas = 0;
  for (const notificacion of store.data.notificaciones) {
    if (notificacion.usuarioId === usuario.id && !notificacion.leida) {
      notificacion.leida = true;
      actualizadas += 1;
    }
  }

  if (actualizadas > 0) {
    store.save();
  }

  return {
    actualizadas,
    mensaje: `Se marcaron ${actualizadas} notificaciones como leídas.`,
  };
}
