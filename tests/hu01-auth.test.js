import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import { autenticarPorToken, cerrarSesion, iniciarSesion } from '../src/modules/hu01-auth.js';

test('HU-01: inicio de sesión exitoso y redirección según rol', () => {
  const store = new DataStore();
  const res = iniciarSesion(store, {
    correo: 'estudiante@universidad.edu',
    password: '123456',
  });

  assert.ok(res.token);
  assert.equal(res.usuario.rol, 'Estudiante');
  assert.equal(res.rutaInicio, '/panel/estudiante');
  assert.equal(res.usuario.passwordHash, undefined);
});

test('HU-01: rechaza credenciales inválidas y usuario inactivo', () => {
  const store = new DataStore();
  assert.throws(
    () => iniciarSesion(store, { correo: 'estudiante@universidad.edu', password: 'mal' }),
    (err) => err.statusCode === 401
  );

  store.data.usuarios.find((u) => u.id === 'u-est-2').activo = false;
  assert.throws(
    () => iniciarSesion(store, { correo: 'juan@universidad.edu', password: '123456' }),
    (err) => err.statusCode === 403
  );
});

test('HU-01: cerrar sesión revoca el token', () => {
  const store = new DataStore();
  const { token } = iniciarSesion(store, {
    correo: 'docente@universidad.edu',
    password: '123456',
  });

  assert.ok(autenticarPorToken(store, token));
  cerrarSesion(store, token);
  assert.equal(autenticarPorToken(store, token), null);
});
