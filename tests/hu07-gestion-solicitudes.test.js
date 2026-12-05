import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  listarSolicitudesCoordinador,
  resolverSolicitud,
} from '../src/modules/hu07-gestion-solicitudes.js';

test('HU-07: coordinador aprueba solicitud pendiente y notifica al estudiante', () => {
  const store = new DataStore();
  const coord = store.data.usuarios.find((u) => u.id === 'u-coord-1');

  const pendientes = listarSolicitudesCoordinador(store, coord, { estado: 'Pendiente' });
  assert.equal(pendientes.length, 1);

  const resuelta = resolverSolicitud(store, coord, {
    solicitudId: pendientes[0].id,
    estado: 'Aprobada',
    observacion: 'Programar supletorio el próximo viernes.',
  });

  assert.equal(resuelta.estado, 'Aprobada');
  assert.equal(resuelta.revisadoPor, coord.id);
  assert.ok(resuelta.fechaRespuesta);

  assert.throws(
    () =>
      resolverSolicitud(store, coord, {
        solicitudId: pendientes[0].id,
        estado: 'Rechazada',
        observacion: 'Ya resuelta',
      }),
    (err) => err.statusCode === 409
  );
});

test('HU-07: exige observación al rechazar una solicitud', () => {
  const store = new DataStore();
  const coord = store.data.usuarios.find((u) => u.id === 'u-coord-1');

  assert.throws(
    () =>
      resolverSolicitud(store, coord, {
        solicitudId: 'sol-1',
        estado: 'Rechazada',
        observacion: '',
      }),
    (err) => err.statusCode === 400
  );
});
