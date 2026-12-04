import { ROLES } from '../db/store.js';
import { AppError, requireRole } from '../utils/http.js';

/**
 * HU-08: Lista todos los cursos y grupos configurados en el sistema para el coordinador.
 */
export function listarCursosYGrupos(store, usuario) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const cursos = store.data.cursos;
  const grupos = store.data.grupos.map((g) => {
    const curso = store.data.cursos.find((c) => c.id === g.cursoId);
    const docente = store.data.usuarios.find((u) => u.id === g.docenteId);
    return {
      ...g,
      cursoCodigo: curso ? curso.codigo : 'N/A',
      cursoNombre: curso ? curso.nombre : 'Curso',
      docenteNombre: docente ? docente.nombre : 'Sin asignar',
      cuposDisponibles: Math.max(0, g.cupoMaximo - g.estudiantesIds.length),
    };
  });

  const docentes = store.data.usuarios
    .filter((u) => u.rol === ROLES.DOCENTE && u.activo)
    .map((u) => ({ id: u.id, nombre: u.nombre, correo: u.correo }));

  const estudiantes = store.data.usuarios
    .filter((u) => u.rol === ROLES.ESTUDIANTE && u.activo)
    .map((u) => ({ id: u.id, nombre: u.nombre, correo: u.correo }));

  return { cursos, grupos, docentes, estudiantes };
}

/**
 * HU-08: Crea un nuevo curso validando código único y créditos positivos.
 */
export function crearCurso(store, usuario, { codigo, nombre, creditos }) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const codigoNorm = String(codigo || '').trim().toUpperCase();
  const nombreLimpio = String(nombre || '').trim();
  const creditosNum = Number(creditos);

  if (!codigoNorm || !nombreLimpio) {
    throw new AppError(400, 'Debe ingresar el código y el nombre del curso.');
  }
  if (!Number.isInteger(creditosNum) || creditosNum <= 0) {
    throw new AppError(400, 'Los créditos del curso deben ser un número entero positivo.');
  }

  const duplicado = store.data.cursos.some((c) => c.codigo.toUpperCase() === codigoNorm);
  if (duplicado) {
    throw new AppError(409, `Ya existe un curso con el código ${codigoNorm}.`);
  }

  const nuevoCurso = {
    id: store.nextId('c'),
    codigo: codigoNorm,
    nombre: nombreLimpio,
    creditos: creditosNum,
    activo: true,
  };

  store.data.cursos.push(nuevoCurso);
  store.save();
  return nuevoCurso;
}

/**
 * HU-08: Edita o activa/desactiva un curso existente.
 */
export function actualizarCurso(store, usuario, { cursoId, nombre, creditos, activo }) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const curso = store.data.cursos.find((c) => c.id === cursoId);
  if (!curso) {
    throw new AppError(404, 'El curso indicado no existe.');
  }

  if (nombre !== undefined) {
    const nombreLimpio = String(nombre).trim();
    if (!nombreLimpio) throw new AppError(400, 'El nombre del curso no puede estar vacío.');
    curso.nombre = nombreLimpio;
  }

  if (creditos !== undefined) {
    const creditosNum = Number(creditos);
    if (!Number.isInteger(creditosNum) || creditosNum <= 0) {
      throw new AppError(400, 'Los créditos deben ser un entero positivo.');
    }
    curso.creditos = creditosNum;
  }

  if (typeof activo === 'boolean') {
    curso.activo = activo;
  }

  store.save();
  return curso;
}

/**
 * HU-08: Crea un nuevo grupo asociado a un curso, con docente, cupo, aula y horario.
 */
export function crearGrupo(
  store,
  usuario,
  { cursoId, codigoGrupo, periodo, docenteId, cupoMaximo, aula, horario = [] }
) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const curso = store.data.cursos.find((c) => c.id === cursoId && c.activo);
  if (!curso) {
    throw new AppError(404, 'El curso seleccionado no existe o está inactivo.');
  }

  const docente = store.data.usuarios.find(
    (u) => u.id === docenteId && u.rol === ROLES.DOCENTE && u.activo
  );
  if (!docente) {
    throw new AppError(400, 'Debe asignar un docente activo válido.');
  }

  const codigoNorm = String(codigoGrupo || '').trim().toUpperCase();
  const periodoNorm = String(periodo || store.data.periodoActual).trim();
  const aulaLimpia = String(aula || '').trim();
  const cupoNum = Number(cupoMaximo);

  if (!codigoNorm || !aulaLimpia) {
    throw new AppError(400, 'Debe especificar código de grupo y aula/modalidad.');
  }
  if (!Number.isInteger(cupoNum) || cupoNum <= 0) {
    throw new AppError(400, 'El cupo máximo debe ser un número entero positivo.');
  }

  const duplicado = store.data.grupos.some(
    (g) =>
      g.cursoId === curso.id &&
      g.codigoGrupo.toUpperCase() === codigoNorm &&
      g.periodo === periodoNorm
  );
  if (duplicado) {
    throw new AppError(409, `Ya existe el grupo ${codigoNorm} para este curso en el período ${periodoNorm}.`);
  }

  const nuevoGrupo = {
    id: store.nextId('g'),
    cursoId: curso.id,
    codigoGrupo: codigoNorm,
    periodo: periodoNorm,
    docenteId: docente.id,
    cupoMaximo: cupoNum,
    aula: aulaLimpia,
    horario: Array.isArray(horario) ? horario : [],
    estudiantesIds: [],
  };

  store.data.grupos.push(nuevoGrupo);
  store.save();
  return nuevoGrupo;
}

/**
 * HU-08: Inscribe a un estudiante en un grupo verificando rol activo, duplicados y cupos disponibles.
 */
export function matricularEstudianteEnGrupo(store, usuario, { grupoId, estudianteId }) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const grupo = store.data.grupos.find((g) => g.id === grupoId);
  if (!grupo) {
    throw new AppError(404, 'El grupo indicado no existe.');
  }

  const estudiante = store.data.usuarios.find(
    (u) => u.id === estudianteId && u.rol === ROLES.ESTUDIANTE && u.activo
  );
  if (!estudiante) {
    throw new AppError(400, 'El usuario indicado no es un estudiante activo.');
  }

  if (grupo.estudiantesIds.includes(estudianteId)) {
    throw new AppError(409, 'El estudiante ya se encuentra matriculado en este grupo.');
  }

  if (grupo.estudiantesIds.length >= grupo.cupoMaximo) {
    throw new AppError(409, 'El grupo ha alcanzado su cupo máximo.');
  }

  grupo.estudiantesIds.push(estudianteId);
  store.save();
  return grupo;
}

/**
 * HU-08: Retira a un estudiante de un grupo.
 */
export function retirarEstudianteDeGrupo(store, usuario, { grupoId, estudianteId }) {
  requireRole(usuario, [ROLES.COORDINADOR]);

  const grupo = store.data.grupos.find((g) => g.id === grupoId);
  if (!grupo) {
    throw new AppError(404, 'El grupo indicado no existe.');
  }

  const idx = grupo.estudiantesIds.indexOf(estudianteId);
  if (idx === -1) {
    throw new AppError(404, 'El estudiante no está matriculado en este grupo.');
  }

  grupo.estudiantesIds.splice(idx, 1);
  store.save();
  return grupo;
}
