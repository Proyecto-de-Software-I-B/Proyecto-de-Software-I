import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  actualizarUsuario,
  crearUsuario,
  listarUsuarios,
} from '../src/modules/hu09-usuarios-roles.js';

test('HU-09: administrador crea usuario, lista por rol y actualiza estado', () => {
  const store = new DataStore();
  const admin = store.data.usuarios.find((u) => u.id === 'u-admin-1');

  const creado = crearUsuario(store, admin, {
    nombre: 'Sofía Nueva',
    correo: 'sofia@universidad.edu',
    password: 'claveSegura1',
    rol: 'Docente',
  });

  assert.equal(creado.rol, 'Docente');
  assert.equal(creado.passwordHash, undefined);

  const docentes = listarUsuarios(store, admin, { rol: 'Docente' });
  assert.ok(docentes.some((u) => u.id === creado.id));

  const actualizado = actualizarUsuario(store, admin, {
    usuarioId: creado.id,
    activo: false,
  });
  assert.equal(actualizado.activo, false);
});

test('HU-09: impide correos duplicados y desactivarse a sí mismo', () => {
  const store = new DataStore();
  const admin = store.data.usuarios.find((u) => u.id === 'u-admin-1');

  assert.throws(
    () =>
      crearUsuario(store, admin, {
        nombre: 'Duplicado',
        correo: 'admin@universidad.edu',
        password: 'claveSegura1',
        rol: 'Estudiante',
      }),
    (err) => err.statusCode === 409
  );

  assert.throws(
    () => actualizarUsuario(store, admin, { usuarioId: admin.id, activo: false }),
    (err) => err.statusCode === 400
  );
});
