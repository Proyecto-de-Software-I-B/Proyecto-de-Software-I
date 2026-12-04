import fs from 'node:fs';
import path from 'node:path';
import { hashPassword } from '../utils/auth-token.js';

export const ROLES = Object.freeze({
  ESTUDIANTE: 'Estudiante',
  DOCENTE: 'Docente',
  COORDINADOR: 'Coordinador',
  ADMINISTRADOR: 'Administrador',
});

/**
 * Crea una copia fresca del estado inicial (datos semilla) del sistema académico.
 */
export function createSeedData() {
  const defaultPassword = hashPassword('123456');

  return {
    periodoActual: '2026-2',
    usuarios: [
      {
        id: 'u-admin-1',
        nombre: 'Laura Admin',
        correo: 'admin@universidad.edu',
        rol: ROLES.ADMINISTRADOR,
        activo: true,
        passwordHash: defaultPassword,
      },
      {
        id: 'u-coord-1',
        nombre: 'Carlos Coordinador',
        correo: 'coordinador@universidad.edu',
        rol: ROLES.COORDINADOR,
        activo: true,
        passwordHash: defaultPassword,
      },
      {
        id: 'u-doc-1',
        nombre: 'Elena Docente',
        correo: 'docente@universidad.edu',
        rol: ROLES.DOCENTE,
        activo: true,
        passwordHash: defaultPassword,
      },
      {
        id: 'u-doc-2',
        nombre: 'Mateo Docente',
        correo: 'docente2@universidad.edu',
        rol: ROLES.DOCENTE,
        activo: true,
        passwordHash: defaultPassword,
      },
      {
        id: 'u-est-1',
        nombre: 'Ana Estudiante',
        correo: 'estudiante@universidad.edu',
        rol: ROLES.ESTUDIANTE,
        activo: true,
        passwordHash: defaultPassword,
      },
      {
        id: 'u-est-2',
        nombre: 'Juan Estudiante',
        correo: 'juan@universidad.edu',
        rol: ROLES.ESTUDIANTE,
        activo: true,
        passwordHash: defaultPassword,
      },
    ],
    cursos: [
      {
        id: 'c-1',
        codigo: 'ING-101',
        nombre: 'Proyecto de Software I',
        creditos: 3,
        activo: true,
      },
      {
        id: 'c-2',
        codigo: 'BD-201',
        nombre: 'Bases de Datos',
        creditos: 4,
        activo: true,
      },
    ],
    grupos: [
      {
        id: 'g-1',
        cursoId: 'c-1',
        codigoGrupo: 'G01',
        periodo: '2026-2',
        docenteId: 'u-doc-1',
        cupoMaximo: 30,
        aula: 'Bloque A - 204',
        horario: [
          { dia: 'Lunes', horaInicio: '08:00', horaFin: '10:00' },
          { dia: 'Miércoles', horaInicio: '08:00', horaFin: '10:00' },
        ],
        estudiantesIds: ['u-est-1', 'u-est-2'],
      },
      {
        id: 'g-2',
        cursoId: 'c-2',
        codigoGrupo: 'G02',
        periodo: '2026-2',
        docenteId: 'u-doc-2',
        cupoMaximo: 25,
        aula: 'Bloque B - 102',
        horario: [
          { dia: 'Martes', horaInicio: '10:00', horaFin: '12:00' },
          { dia: 'Jueves', horaInicio: '10:00', horaFin: '12:00' },
        ],
        estudiantesIds: ['u-est-1'],
      },
    ],
    calificaciones: [
      {
        id: 'cal-1',
        grupoId: 'g-1',
        estudianteId: 'u-est-1',
        corte: 'Corte 1',
        nota: 4.3,
        peso: 0.3,
        actualizadoPor: 'u-doc-1',
        fechaActualizacion: '2026-09-15T10:00:00.000Z',
      },
      {
        id: 'cal-2',
        grupoId: 'g-1',
        estudianteId: 'u-est-1',
        corte: 'Corte 2',
        nota: 4.5,
        peso: 0.35,
        actualizadoPor: 'u-doc-1',
        fechaActualizacion: '2026-10-20T10:00:00.000Z',
      },
    ],
    asistencias: [
      {
        id: 'asis-1',
        grupoId: 'g-1',
        fecha: '2026-11-30',
        registros: [
          { estudianteId: 'u-est-1', estado: 'Presente' },
          { estudianteId: 'u-est-2', estado: 'Ausente' },
        ],
        registradoPor: 'u-doc-1',
      },
    ],
    solicitudes: [
      {
        id: 'sol-1',
        estudianteId: 'u-est-1',
        cursoId: 'c-2',
        tipo: 'Supletorio',
        motivo: 'Incapacidad médica certificada en fecha del parcial.',
        soporte: 'certificado-medico-01.pdf',
        estado: 'Pendiente',
        observacionCoordinador: '',
        revisadoPor: null,
        fechaCreacion: '2026-12-01T14:00:00.000Z',
        fechaRespuesta: null,
      },
    ],
    notificaciones: [
      {
        id: 'not-1',
        usuarioId: 'u-est-1',
        titulo: 'Bienvenido al período 2026-2',
        mensaje: 'Tu matrícula académica ha sido activada correctamente.',
        tipo: 'sistema',
        leida: false,
        fechaCreacion: '2026-11-28T09:00:00.000Z',
      },
    ],
    tokensRevocados: [],
  };
}

/**
 * Almacén de datos con persistencia opcional en archivo JSON (ideal para desarrollo y pruebas aisladas).
 */
export class DataStore {
  constructor(filePath = null) {
    this.filePath = filePath;
    if (filePath && fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      this.data = JSON.parse(content);
    } else {
      this.data = createSeedData();
      this.save();
    }
  }

  save() {
    if (!this.filePath) return;
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf8');
  }

  reset() {
    this.data = createSeedData();
    this.save();
  }

  nextId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }
}
