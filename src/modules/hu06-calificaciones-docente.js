import { ROLES } from '../db/store.js';
import { AppError, requireRole } from '../utils/http.js';
import { crearNotificacion } from './hu10-notificaciones.js';

function validarGrupoDocente(store, usuario, grupoId) {
  const grupo = store.data.grupos.find((g) => g.id === grupoId);
  if (!grupo) {
    throw new AppError(404, 'El grupo indicado no existe.');
  }
  if (grupo.docenteId !== usuario.id) {
    throw new AppError(403, 'No puedes registrar calificaciones en un grupo que no tienes asignado.');
  }
  return grupo;
}

/**
 * HU-06: Lista las calificaciones registradas para un grupo asignado al docente.
 */
export function listarCalificacionesGrupoDocente(store, usuario, { grupoId }) {
  requireRole(usuario, [ROLES.DOCENTE]);
  const grupo = validarGrupoDocente(store, usuario, grupoId);
  const curso = store.data.cursos.find((c) => c.id === grupo.cursoId);

  const calificaciones = store.data.calificaciones
    .filter((c) => c.grupoId === grupo.id)
    .map((c) => {
      const est = store.data.usuarios.find((u) => u.id === c.estudianteId);
      return {
        ...c,
        estudianteNombre: est ? est.nombre : 'Estudiante',
      };
    });

  return {
    grupoId: grupo.id,
    codigoGrupo: grupo.codigoGrupo,
    cursoNombre: curso ? curso.nombre : 'Curso',
    calificaciones,
  };
}

/**
 * HU-06: Registra o actualiza la calificación de un estudiante en un corte (rango 0.0 a 5.0).
 */
export function registrarCalificacion(
  store,
  usuario,
  { grupoId, estudianteId, corte, nota, peso = 0.3 }
) {
  requireRole(usuario, [ROLES.DOCENTE]);
  const grupo = validarGrupoDocente(store, usuario, grupoId);

  if (!grupo.estudiantesIds.includes(estudianteId)) {
    throw new AppError(400, 'El estudiante no está matriculado en el grupo seleccionado.');
  }

  const corteLimpio = String(corte || '').trim();
  if (!corteLimpio) {
    throw new AppError(400, 'Debe especificar el nombre del corte o evaluación.');
  }

  const notaNum = Number(nota);
  if (!Number.isFinite(notaNum) || notaNum < 0 || notaNum > 5) {
    throw new AppError(400, 'La calificación debe ser un número entre 0.0 y 5.0.');
  }

  const pesoNum = Number(peso);
  if (!Number.isFinite(pesoNum) || pesoNum <= 0 || pesoNum > 1) {
    throw new AppError(400, 'El peso de la evaluación debe ser mayor que 0 y menor o igual a 1.');
  }

  const notaRedondeada = Number(notaNum.toFixed(2));
  const fechaActualizacion = new Date().toISOString();

  let calificacion = store.data.calificaciones.find(
    (c) =>
      c.grupoId === grupo.id &&
      c.estudianteId === estudianteId &&
      c.corte.toLowerCase() === corteLimpio.toLowerCase()
  );

  if (calificacion) {
    calificacion.nota = notaRedondeada;
    calificacion.peso = pesoNum;
    calificacion.actualizadoPor = usuario.id;
    calificacion.fechaActualizacion = fechaActualizacion;
  } else {
    calificacion = {
      id: store.nextId('cal'),
      grupoId: grupo.id,
      estudianteId,
      corte: corteLimpio,
      nota: notaRedondeada,
      peso: pesoNum,
      actualizadoPor: usuario.id,
      fechaActualizacion,
    };
    store.data.calificaciones.push(calificacion);
  }

  store.save();

  const curso = store.data.cursos.find((c) => c.id === grupo.cursoId);
  crearNotificacion(store, {
    usuarioId: estudianteId,
    titulo: 'Nueva calificación registrada',
    mensaje: `Se registró la nota ${notaRedondeada} en ${corteLimpio} para ${curso ? curso.nombre : 'tu curso'}.`,
    tipo: 'calificacion',
  });

  return calificacion;
}
