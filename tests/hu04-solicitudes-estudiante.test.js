import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  crearSolicitudEstudiante,
  listarSolicitudesEstudiante,
} from '../src/modules/hu04-solicitudes-estudiante.js';

test('HU-04: estudiante crea solicitud de habilitación en estado Pendiente y la consulta', () => {
  const store = new DataStore();
  const estudiante = store.data.usuarios.find((u) => u.id === 'u-est-1');

  const creada = crearSolicitudEstudiante(store, estudiante, {
    cursoId: 'c-1',
    tipo: 'Habilitación',
    motivo: 'Solicito presentar habilitación de acuerdo con el reglamento estudiantil.',
    soporte: 'comprobante-pago.pdf',
  });

  assert.equal(creada.estado, 'Pendiente');
  assert.equal(creada.tipo, 'Habilitación');

  const lista = listarSolicitudesEstudiante(store, estudiante);
  assert.ok(lista.some((s) => s.id === creada.id));
});

test('HU-04: rechaza tipo inválido o curso donde no está matriculado', () => {
  const store = new DataStore();
  const juan = store.data.usuarios.find((u) => u.id === 'u-est-2');

  assert.throws(
    () =>
      crearSolicitudEstudiante(store, juan, {
        cursoId: 'c-1',
        tipo: 'Otro',
        motivo: 'Motivo suficientemente largo para prueba.',
      }),
    (err) => err.statusCode === 400
  );

  assert.throws(
    () =>
      crearSolicitudEstudiante(store, juan, {
        cursoId: 'c-2',
        tipo: 'Supletorio',
        motivo: 'Motivo suficientemente largo para prueba.',
      }),
    (err) => err.statusCode === 403
  );
});
