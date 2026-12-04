import { ROLES } from '../db/store.js';
import { requireRole } from '../utils/http.js';

/**
 * Calcula la nota acumulada ponderada o simple a partir de las calificaciones de un curso.
 */
function calcularResumenNotas(notas) {
  if (notas.length === 0) {
    return {
      notaAcumulada: null,
      porcentajeEvaluado: 0,
      estado: 'Pendiente',
    };
  }

  const pesoTotal = notas.reduce((acc, item) => acc + (Number(item.peso) || 0), 0);
  let notaAcumulada;

  if (pesoTotal > 0) {
    const sumaPonderada = notas.reduce(
      (acc, item) => acc + Number(item.nota) * (Number(item.peso) || 0),
      0
    );
    notaAcumulada = Number((sumaPonderada / pesoTotal).toFixed(2));
  } else {
    const sumaSimple = notas.reduce((acc, item) => acc + Number(item.nota), 0);
    notaAcumulada = Number((sumaSimple / notas.length).toFixed(2));
  }

  return {
    notaAcumulada,
    porcentajeEvaluado: Math.round(pesoTotal * 100),
    estado: notaAcumulada >= 3.0 ? 'Aprobando' : 'En riesgo',
  };
}

/**
 * HU-03: Consulta las calificaciones por asignatura del estudiante autenticado.
 */
export function consultarCalificacionesEstudiante(store, usuario, { periodo } = {}) {
  requireRole(usuario, [ROLES.ESTUDIANTE]);

  const periodoObjetivo = periodo || store.data.periodoActual;
  const gruposMatriculados = store.data.grupos.filter(
    (g) => g.periodo === periodoObjetivo && g.estudiantesIds.includes(usuario.id)
  );

  const cursos = gruposMatriculados.map((grupo) => {
    const curso = store.data.cursos.find((c) => c.id === grupo.cursoId);
    const notas = store.data.calificaciones
      .filter((cal) => cal.grupoId === grupo.id && cal.estudianteId === usuario.id)
      .map((cal) => ({
        id: cal.id,
        corte: cal.corte,
        nota: cal.nota,
        peso: cal.peso,
        fechaActualizacion: cal.fechaActualizacion,
      }));

    const resumen = calcularResumenNotas(notas);

    return {
      grupoId: grupo.id,
      codigoGrupo: grupo.codigoGrupo,
      cursoCodigo: curso ? curso.codigo : 'N/A',
      cursoNombre: curso ? curso.nombre : 'Curso no encontrado',
      notas,
      ...resumen,
    };
  });

  return {
    estudianteId: usuario.id,
    periodo: periodoObjetivo,
    cursos,
  };
}
