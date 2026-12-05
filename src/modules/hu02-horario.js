import { ROLES } from '../db/store.js';
import { requireRole } from '../utils/http.js';

/**
 * HU-02: Consulta el horario de clases asignado al estudiante autenticado.
 */
export function consultarHorarioEstudiante(store, usuario, { periodo } = {}) {
  requireRole(usuario, [ROLES.ESTUDIANTE]);

  const periodoObjetivo = periodo || store.data.periodoActual;
  const gruposMatriculados = store.data.grupos.filter(
    (g) => g.periodo === periodoObjetivo && g.estudiantesIds.includes(usuario.id)
  );

  const bloques = gruposMatriculados.map((grupo) => {
    const curso = store.data.cursos.find((c) => c.id === grupo.cursoId);
    const docente = store.data.usuarios.find((u) => u.id === grupo.docenteId);

    return {
      grupoId: grupo.id,
      codigoGrupo: grupo.codigoGrupo,
      cursoId: grupo.cursoId,
      cursoCodigo: curso ? curso.codigo : 'N/A',
      cursoNombre: curso ? curso.nombre : 'Curso no encontrado',
      creditos: curso ? curso.creditos : 0,
      docente: docente ? docente.nombre : 'Por asignar',
      aula: grupo.aula,
      sesiones: grupo.horario,
    };
  });

  return {
    estudianteId: usuario.id,
    periodo: periodoObjetivo,
    bloques,
    mensaje:
      bloques.length === 0
        ? `No tienes asignaturas matriculadas para el período ${periodoObjetivo}.`
        : null,
  };
}
