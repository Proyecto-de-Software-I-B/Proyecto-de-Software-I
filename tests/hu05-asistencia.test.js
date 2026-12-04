import test from 'node:test';
import assert from 'node:assert/strict';
import { DataStore } from '../src/db/store.js';
import {
  consultarAsistenciaGrupo,
  listarGruposDocente,
  registrarAsistencia,
} from '../src/modules/hu05-asistencia.js';

test('HU-05: docente lista sus grupos, registra y actualiza asistencia', () => {
  const store = new DataStore();
  const docente = store.data.usuarios.find((u) => u.id === 'u-doc-1');

  const grupos = listarGruposDocente(store, docente);
  assert.equal(grupos.length, 1);
  assert.equal(grupos[0].grupoId, 'g-1');

  const guardado = registrarAsistencia(store, docente, {
    grupoId: 'g-1',
    fecha: '2026-12-04',
    registros: [
      { estudianteId: 'u-est-1', estado: 'Presente' },
      { estudianteId: 'u-est-2', estado: 'Tardanza' },
    ],
  });

  assert.equal(guardado.registros.length, 2);

  const consulta = consultarAsistenciaGrupo(store, docente, {
    grupoId: 'g-1',
    fecha: '2026-12-04',
  });
  assert.equal(consulta.registrada, true);
  assert.equal(consulta.estudiantes.find((e) => e.estudianteId === 'u-est-2').estado, 'Tardanza');
});

test('HU-05: docente no puede registrar asistencia en grupo ajeno', () => {
  const store = new DataStore();
  const docente = store.data.usuarios.find((u) => u.id === 'u-doc-1');

  assert.throws(
    () =>
      registrarAsistencia(store, docente, {
        grupoId: 'g-2',
        fecha: '2026-12-04',
        registros: [{ estudianteId: 'u-est-1', estado: 'Presente' }],
      }),
    (err) => err.statusCode === 403
  );
});
