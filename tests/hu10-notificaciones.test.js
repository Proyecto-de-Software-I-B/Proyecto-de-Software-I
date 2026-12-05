import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  crearNotificacion,
  listarNotificaciones,
  marcarNotificacionLeida,
  marcarTodasLeidas,
} from '../src/modules/hu10-notificaciones.js';

test('HU-10: usuario lista sus notificaciones y las marca como leídas', () => {
  const store = new DataStore();
  const est1 = store.data.usuarios.find((u) => u.id === 'u-est-1');
  const est2 = store.data.usuarios.find((u) => u.id === 'u-est-2');

  const extra = crearNotificacion(store, {
    usuarioId: est1.id,
    titulo: 'Recordatorio',
    mensaje: 'Tienes clase a las 08:00.',
  });

  const res = listarNotificaciones(store, est1);
  assert.equal(res.totalNoLeidas, 2);

  assert.throws(
    () => marcarNotificacionLeida(store, est2, { notificacionId: extra.id }),
    (err) => err.statusCode === 403
  );

  marcarNotificacionLeida(store, est1, { notificacionId: extra.id });
  assert.equal(listarNotificaciones(store, est1).totalNoLeidas, 1);

  const todas = marcarTodasLeidas(store, est1);
  assert.equal(todas.actualizadas, 1);
  assert.equal(listarNotificaciones(store, est1).totalNoLeidas, 0);
});
