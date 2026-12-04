import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import { consultarCalificacionesEstudiante } from '../src/modules/hu03-calificaciones-estudiante.js';

test('HU-03: estudiante consulta sus calificaciones y promedio acumulado', () => {
  const store = new DataStore();
  const estudiante = store.data.usuarios.find((u) => u.id === 'u-est-1');

  const resultado = consultarCalificacionesEstudiante(store, estudiante);
  assert.equal(resultado.cursos.length, 2);

  const ing101 = resultado.cursos.find((c) => c.cursoCodigo === 'ING-101');
  assert.equal(ing101.notas.length, 2);
  assert.ok(ing101.notaAcumulada > 4.0);
  assert.equal(ing101.estado, 'Aprobando');

  const bd201 = resultado.cursos.find((c) => c.cursoCodigo === 'BD-201');
  assert.equal(bd201.notas.length, 0);
  assert.equal(bd201.estado, 'Pendiente');
});

test('HU-03: un estudiante solo ve sus propias calificaciones', () => {
  const store = new DataStore();
  const juan = store.data.usuarios.find((u) => u.id === 'u-est-2');

  const resultado = consultarCalificacionesEstudiante(store, juan);
  const ing101 = resultado.cursos.find((c) => c.cursoCodigo === 'ING-101');
  assert.equal(ing101.notas.length, 0);
});
