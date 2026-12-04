import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  listarCalificacionesGrupoDocente,
  registrarCalificacion,
} from '../src/modules/hu06-calificaciones-docente.js';

test('HU-06: docente registra calificación válida y genera notificación al estudiante', () => {
  const store = new DataStore();
  const docente = store.data.usuarios.find((u) => u.id === 'u-doc-1');

  const notifsAntes = store.data.notificaciones.filter((n) => n.usuarioId === 'u-est-1').length;

  const nota = registrarCalificacion(store, docente, {
    grupoId: 'g-1',
    estudianteId: 'u-est-1',
    corte: 'Corte 3',
    nota: 4.8,
    peso: 0.35,
  });

  assert.equal(nota.nota, 4.8);
  assert.equal(nota.corte, 'Corte 3');

  const lista = listarCalificacionesGrupoDocente(store, docente, { grupoId: 'g-1' });
  assert.ok(lista.calificaciones.some((c) => c.corte === 'Corte 3'));

  const notifsDespues = store.data.notificaciones.filter((n) => n.usuarioId === 'u-est-1').length;
  assert.equal(notifsDespues, notifsAntes + 1);
});

test('HU-06: rechaza notas fuera de rango (0.0 a 5.0) o grupo no asignado', () => {
  const store = new DataStore();
  const docente = store.data.usuarios.find((u) => u.id === 'u-doc-1');

  assert.throws(
    () =>
      registrarCalificacion(store, docente, {
        grupoId: 'g-1',
        estudianteId: 'u-est-1',
        corte: 'Corte 3',
        nota: 5.5,
      }),
    (err) => err.statusCode === 400
  );

  assert.throws(
    () =>
      registrarCalificacion(store, docente, {
        grupoId: 'g-2',
        estudianteId: 'u-est-1',
        corte: 'Corte 1',
        nota: 4.0,
      }),
    (err) => err.statusCode === 403
  );
});
