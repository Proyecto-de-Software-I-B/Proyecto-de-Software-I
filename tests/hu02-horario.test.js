import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import { consultarHorarioEstudiante } from '../src/modules/hu02-horario.js';

test('HU-02: estudiante consulta su horario matriculado', () => {
  const store = new DataStore();
  const estudiante = store.data.usuarios.find((u) => u.id === 'u-est-1');

  const horario = consultarHorarioEstudiante(store, estudiante);
  assert.equal(horario.periodo, '2026-2');
  assert.equal(horario.bloques.length, 2);
  assert.equal(horario.bloques[0].cursoCodigo, 'ING-101');
  assert.equal(horario.mensaje, null);
});

test('HU-02: muestra mensaje informativo si no tiene asignaturas en el período', () => {
  const store = new DataStore();
  const estudiante = store.data.usuarios.find((u) => u.id === 'u-est-1');

  const horario = consultarHorarioEstudiante(store, estudiante, { periodo: '2099-1' });
  assert.equal(horario.bloques.length, 0);
  assert.ok(horario.mensaje.includes('2099-1'));
});

test('HU-02: restringe acceso a usuarios que no son estudiantes', () => {
  const store = new DataStore();
  const docente = store.data.usuarios.find((u) => u.id === 'u-doc-1');

  assert.throws(
    () => consultarHorarioEstudiante(store, docente),
    (err) => err.statusCode === 403
  );
});
