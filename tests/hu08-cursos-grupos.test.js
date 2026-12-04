import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  actualizarCurso,
  crearCurso,
  crearGrupo,
  listarCursosYGrupos,
  matricularEstudianteEnGrupo,
  retirarEstudianteDeGrupo,
} from '../src/modules/hu08-cursos-grupos.js';

test('HU-08: coordinador crea curso, grupo, matricula y retira estudiante respetando cupos', () => {
  const store = new DataStore();
  const coord = store.data.usuarios.find((u) => u.id === 'u-coord-1');

  const curso = crearCurso(store, coord, {
    codigo: 'ARQ-301',
    nombre: 'Arquitectura de Software',
    creditos: 3,
  });
  assert.equal(curso.codigo, 'ARQ-301');

  actualizarCurso(store, coord, { cursoId: curso.id, creditos: 4 });

  const grupo = crearGrupo(store, coord, {
    cursoId: curso.id,
    codigoGrupo: 'G01',
    periodo: '2026-2',
    docenteId: 'u-doc-1',
    cupoMaximo: 1,
    aula: 'Lab 3',
  });

  matricularEstudianteEnGrupo(store, coord, {
    grupoId: grupo.id,
    estudianteId: 'u-est-1',
  });

  assert.throws(
    () =>
      matricularEstudianteEnGrupo(store, coord, {
        grupoId: grupo.id,
        estudianteId: 'u-est-2',
      }),
    (err) => err.statusCode === 409
  );

  retirarEstudianteDeGrupo(store, coord, {
    grupoId: grupo.id,
    estudianteId: 'u-est-1',
  });

  const vista = listarCursosYGrupos(store, coord);
  assert.ok(vista.cursos.some((c) => c.id === curso.id && c.creditos === 4));
});

test('HU-08: rechaza códigos de curso duplicados', () => {
  const store = new DataStore();
  const coord = store.data.usuarios.find((u) => u.id === 'u-coord-1');

  assert.throws(
    () =>
      crearCurso(store, coord, {
        codigo: 'ING-101',
        nombre: 'Duplicado',
        creditos: 3,
      }),
    (err) => err.statusCode === 409
  );
});
