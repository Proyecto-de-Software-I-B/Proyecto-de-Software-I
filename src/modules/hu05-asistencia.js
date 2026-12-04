import { ROLES } from '../db/store.js';
import { AppError, requireRole } from '../utils/http.js';

export const ESTADOS_ASISTENCIA = Object.freeze(['Presente', 'Ausente', 'Tardanza', 'Excusa']);

function obtenerGrupoDelDocente(store, usuario, grupoId) {
  const grupo = store.data.grupos.find((g) => g.id === grupoId);
  if (!grupo) {
    throw new AppError(404, 'El grupo indicado no existe.');
  }
  if (grupo.docenteId !== usuario.id) {
    throw new AppError(403, 'No tienes permiso para gestionar asistencia en un grupo que no tienes asignado.');
  }
  return grupo;
}

/**
 * Lista los grupos asignados al docente con el detalle de sus estudiantes matriculados.
 */
export function listarGruposDocente(store, usuario) {
  requireRole(usuario, [ROLES.DOCENTE]);

  return store.data.grupos
    .filter((g) => g.docenteId === usuario.id)
    .map((grupo) => {
      const curso = store.data.cursos.find((c) => c.id === grupo.cursoId);
      const estudiantes = grupo.estudiantesIds
        .map((estId) => store.data.usuarios.find((u) => u.id === estId))
        .filter(Boolean)
        .map((u) => ({ id: u.id, nombre: u.nombre, correo: u.correo }));

      return {
        grupoId: grupo.id,
        codigoGrupo: grupo.codigoGrupo,
        periodo: grupo.periodo,
        aula: grupo.aula,
        cursoId: grupo.cursoId,
        cursoCodigo: curso ? curso.codigo : 'N/A',
        cursoNombre: curso ? curso.nombre : 'Curso no encontrado',
        estudiantes,
      };
    });
}

/**
 * HU-05: Consulta la asistencia de un grupo en una fecha específica (o plantilla inicial).
 */
export function consultarAsistenciaGrupo(store, usuario, { grupoId, fecha }) {
  requireRole(usuario, [ROLES.DOCENTE]);
  const grupo = obtenerGrupoDelDocente(store, usuario, grupoId);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(fecha || ''))) {
    throw new AppError(400, 'La fecha debe tener el formato YYYY-MM-DD.');
  }

  const existente = store.data.asistencias.find(
    (a) => a.grupoId === grupo.id && a.fecha === fecha
  );

  const estudiantes = grupo.estudiantesIds.map((estId) => {
    const est = store.data.usuarios.find((u) => u.id === estId);
    const registro = existente?.registros.find((r) => r.estudianteId === estId);
    return {
      estudianteId: estId,
      nombre: est ? est.nombre : 'Estudiante',
      estado: registro ? registro.estado : 'Presente',
    };
  });

  return {
    grupoId: grupo.id,
    fecha,
    registrada: Boolean(existente),
    estudiantes,
  };
}

/**
 * HU-05: Registra o actualiza la asistencia de los estudiantes de un grupo en una fecha.
 */
export function registrarAsistencia(store, usuario, { grupoId, fecha, registros }) {
  requireRole(usuario, [ROLES.DOCENTE]);
  const grupo = obtenerGrupoDelDocente(store, usuario, grupoId);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(fecha || ''))) {
    throw new AppError(400, 'La fecha debe tener el formato YYYY-MM-DD.');
  }

  if (!Array.isArray(registros) || registros.length === 0) {
    throw new AppError(400, 'Debe enviar al menos un registro de asistencia.');
  }

  const registrosValidados = registros.map((item) => {
    if (!grupo.estudiantesIds.includes(item.estudianteId)) {
      throw new AppError(400, `El estudiante ${item.estudianteId} no está matriculado en este grupo.`);
    }
    if (!ESTADOS_ASISTENCIA.includes(item.estado)) {
      throw new AppError(
        400,
        `Estado de asistencia inválido (${item.estado}). Permitidos: ${ESTADOS_ASISTENCIA.join(', ')}.`
      );
    }
    return {
      estudianteId: item.estudianteId,
      estado: item.estado,
    };
  });

  let registroExistente = store.data.asistencias.find(
    (a) => a.grupoId === grupo.id && a.fecha === fecha
  );

  if (registroExistente) {
    registroExistente.registros = registrosValidados;
    registroExistente.registradoPor = usuario.id;
  } else {
    registroExistente = {
      id: store.nextId('asis'),
      grupoId: grupo.id,
      fecha,
      registros: registrosValidados,
      registradoPor: usuario.id,
    };
    store.data.asistencias.push(registroExistente);
  }

  store.save();
  return registroExistente;
}
