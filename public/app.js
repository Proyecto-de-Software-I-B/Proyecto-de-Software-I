const state = {
  token: localStorage.getItem('token') || null,
  usuario: null,
  gruposDocente: [],
};

const $ = (id) => document.getElementById(id);

function showFeedback(msg, isError = false) {
  const el = $('feedback');
  el.textContent = msg;
  el.className = `feedback ${isError ? 'err' : 'ok'}`;
  setTimeout(() => el.classList.add('hidden'), 4500);
}

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error en la operación');
  return data;
}

async function cargarNotificaciones() {
  const data = await api('/api/hu10/notificaciones');
  $('notif-count').textContent = data.totalNoLeidas;
  const list = $('notif-list');
  list.innerHTML = '';

  if (data.notificaciones.length === 0) {
    list.innerHTML = '<li>No tienes notificaciones.</li>';
    return;
  }

  for (const n of data.notificaciones) {
    const li = document.createElement('li');
    if (!n.leida) li.classList.add('unread');
    li.innerHTML = `
      <div>
        <strong>${n.titulo}</strong><br />
        <small>${n.mensaje}</small>
      </div>
      ${
        n.leida
          ? '<small>Leída</small>'
          : `<button class="btn btn-outline" data-leer="${n.id}">Marcar leída</button>`
      }
    `;
    list.appendChild(li);
  }

  list.querySelectorAll('[data-leer]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await api(`/api/hu10/notificaciones/${btn.dataset.leer}/leer`, { method: 'PATCH' });
      await cargarNotificaciones();
    });
  });
}

async function cargarPanelEstudiante() {
  const [horario, califs, solicitudes] = await Promise.all([
    api('/api/hu02/horario'),
    api('/api/hu03/calificaciones'),
    api('/api/hu04/solicitudes'),
  ]);

  $('horario-container').innerHTML = horario.bloques.length
    ? `<table><thead><tr><th>Curso</th><th>Grupo</th><th>Docente</th><th>Aula</th><th>Horario</th></tr></thead><tbody>${horario.bloques
        .map(
          (b) =>
            `<tr><td>${b.cursoCodigo} - ${b.cursoNombre}</td><td>${b.codigoGrupo}</td><td>${b.docente}</td><td>${b.aula}</td><td>${b.sesiones
              .map((s) => `${s.dia} ${s.horaInicio}-${s.horaFin}`)
              .join(', ')}</td></tr>`
        )
        .join('')}</tbody></table>`
    : `<p>${horario.mensaje}</p>`;

  $('calificaciones-est-container').innerHTML = califs.cursos
    .map(
      (c) => `
      <div>
        <strong>${c.cursoCodigo} - ${c.cursoNombre}</strong>
        (Acumulado: ${c.notaAcumulada ?? 'Pendiente'} | Estado: ${c.estado})
        <ul>${c.notas.map((n) => `<li>${n.corte}: ${n.nota} (${Math.round(n.peso * 100)}%)</li>`).join('') || '<li>Sin notas registradas</li>'}</ul>
      </div>`
    )
    .join('');

  const cursosUnicos = [];
  for (const b of horario.bloques) {
    if (!cursosUnicos.some((x) => x.id === b.cursoId)) {
      cursosUnicos.push({ id: b.cursoId, codigo: b.cursoCodigo, nombre: b.cursoNombre });
    }
  }
  $('sol-curso').innerHTML = cursosUnicos
    .map((c) => `<option value="${c.id}">${c.codigo} - ${c.nombre}</option>`)
    .join('');

  $('mis-solicitudes-container').innerHTML = solicitudes.length
    ? `<table><thead><tr><th>Tipo</th><th>Curso</th><th>Estado</th><th>Observación</th></tr></thead><tbody>${solicitudes
        .map(
          (s) =>
            `<tr><td>${s.tipo}</td><td>${s.cursoNombre}</td><td>${s.estado}</td><td>${s.observacionCoordinador || '-'}</td></tr>`
        )
        .join('')}</tbody></table>`
    : '<p>No has enviado solicitudes.</p>';
}

async function cargarPanelDocente() {
  state.gruposDocente = await api('/api/hu05/grupos');
  const selectGrupo = $('docente-grupo');
  selectGrupo.innerHTML = state.gruposDocente
    .map((g) => `<option value="${g.grupoId}">${g.cursoCodigo} - ${g.cursoNombre} (${g.codigoGrupo})</option>`)
    .join('');

  $('asis-fecha').value = new Date().toISOString().slice(0, 10);
  await cargarDatosGrupoDocente();
}

async function cargarDatosGrupoDocente() {
  const grupoId = $('docente-grupo').value;
  if (!grupoId) return;
  const grupo = state.gruposDocente.find((g) => g.grupoId === grupoId);
  $('nota-estudiante').innerHTML = (grupo?.estudiantes || [])
    .map((e) => `<option value="${e.id}">${e.nombre}</option>`)
    .join('');

  const [asis, califs] = await Promise.all([
    api(`/api/hu05/asistencia?grupoId=${grupoId}&fecha=${$('asis-fecha').value}`),
    api(`/api/hu06/calificaciones?grupoId=${grupoId}`),
  ]);

  $('asistencia-lista').innerHTML = asis.estudiantes
    .map(
      (e) => `
      <div class="inline-row" style="margin:0.4rem 0">
        <span>${e.nombre}</span>
        <select data-est-asis="${e.estudianteId}">
          ${['Presente', 'Ausente', 'Tardanza', 'Excusa']
            .map((st) => `<option value="${st}" ${e.estado === st ? 'selected' : ''}>${st}</option>`)
            .join('')}
        </select>
      </div>`
    )
    .join('');

  $('notas-docente-container').innerHTML = califs.calificaciones.length
    ? `<table><thead><tr><th>Estudiante</th><th>Corte</th><th>Nota</th></tr></thead><tbody>${califs.calificaciones
        .map((c) => `<tr><td>${c.estudianteNombre}</td><td>${c.corte}</td><td>${c.nota}</td></tr>`)
        .join('')}</tbody></table>`
    : '<p>No hay calificaciones registradas en este grupo.</p>';
}

async function cargarPanelCoordinador() {
  const [solicitudes, academico] = await Promise.all([
    api('/api/hu07/solicitudes'),
    api('/api/hu08/academico'),
  ]);

  $('coord-solicitudes-container').innerHTML = solicitudes.length
    ? `<table><thead><tr><th>Estudiante</th><th>Curso</th><th>Tipo</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${solicitudes
        .map(
          (s) => `
          <tr>
            <td>${s.estudianteNombre}</td>
            <td>${s.cursoNombre}</td>
            <td>${s.tipo}</td>
            <td>${s.estado}</td>
            <td>
              ${
                s.estado === 'Pendiente'
                  ? `<button class="btn btn-primary" data-aprobar="${s.id}">Aprobar</button>
                     <button class="btn btn-danger" data-rechazar="${s.id}">Rechazar</button>`
                  : s.observacionCoordinador || 'Resuelta'
              }
            </td>
          </tr>`
        )
        .join('')}</tbody></table>`
    : '<p>Sin solicitudes.</p>';

  document.querySelectorAll('[data-aprobar]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await api(`/api/hu07/solicitudes/${btn.dataset.aprobar}`, {
        method: 'PATCH',
        body: JSON.stringify({ estado: 'Aprobada', observacion: 'Aprobada por coordinación.' }),
      });
      showFeedback('Solicitud aprobada y estudiante notificado.');
      await cargarPanelCoordinador();
    })
  );

  document.querySelectorAll('[data-rechazar]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      await api(`/api/hu07/solicitudes/${btn.dataset.rechazar}`, {
        method: 'PATCH',
        body: JSON.stringify({ estado: 'Rechazada', observacion: 'No cumple requisitos.' }),
      });
      showFeedback('Solicitud rechazada y estudiante notificado.');
      await cargarPanelCoordinador();
    })
  );

  $('coord-academico-container').innerHTML = `
    <h3>Cursos (${academico.cursos.length})</h3>
    <ul>${academico.cursos.map((c) => `<li>${c.codigo} - ${c.nombre} (${c.creditos} créditos)</li>`).join('')}</ul>
    <h3>Grupos (${academico.grupos.length})</h3>
    <ul>${academico.grupos.map((g) => `<li>${g.cursoCodigo} ${g.codigoGrupo} · Docente: ${g.docenteNombre} · Cupos disp: ${g.cuposDisponibles}</li>`).join('')}</ul>
  `;
}

async function cargarPanelAdmin() {
  const usuarios = await api('/api/hu09/usuarios');
  $('admin-usuarios-container').innerHTML = `
    <table><thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th><th>Acción</th></tr></thead><tbody>
      ${usuarios
        .map(
          (u) => `
          <tr>
            <td>${u.nombre}</td>
            <td>${u.correo}</td>
            <td>${u.rol}</td>
            <td>${u.activo ? 'Activo' : 'Inactivo'}</td>
            <td><button class="btn btn-outline" data-toggle-user="${u.id}" data-activo="${!u.activo}">
              ${u.activo ? 'Desactivar' : 'Activar'}
            </button></td>
          </tr>`
        )
        .join('')}
    </tbody></table>`;

  document.querySelectorAll('[data-toggle-user]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      try {
        await api(`/api/hu09/usuarios/${btn.dataset.toggleUser}`, {
          method: 'PATCH',
          body: JSON.stringify({ activo: btn.dataset.activo === 'true' }),
        });
        await cargarPanelAdmin();
      } catch (e) {
        showFeedback(e.message, true);
      }
    })
  );
}

async function mostrarDashboard() {
  $('login-section').classList.add('hidden');
  $('dashboard-section').classList.remove('hidden');
  $('user-bar').classList.remove('hidden');
  $('user-badge').textContent = `${state.usuario.nombre} (${state.usuario.rol})`;

  document.querySelectorAll('.role-panel').forEach((el) => el.classList.add('hidden'));
  await cargarNotificaciones();

  if (state.usuario.rol === 'Estudiante') {
    $('panel-estudiante').classList.remove('hidden');
    await cargarPanelEstudiante();
  } else if (state.usuario.rol === 'Docente') {
    $('panel-docente').classList.remove('hidden');
    await cargarPanelDocente();
  } else if (state.usuario.rol === 'Coordinador') {
    $('panel-coordinador').classList.remove('hidden');
    await cargarPanelCoordinador();
  } else if (state.usuario.rol === 'Administrador') {
    $('panel-administrador').classList.remove('hidden');
    await cargarPanelAdmin();
  }
}

$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const res = await api('/api/hu01/login', {
      method: 'POST',
      body: JSON.stringify({
        correo: $('login-email').value,
        password: $('login-password').value,
      }),
    });
    state.token = res.token;
    state.usuario = res.usuario;
    localStorage.setItem('token', res.token);
    await mostrarDashboard();
    showFeedback(`Bienvenido, ${res.usuario.nombre}`);
  } catch (err) {
    showFeedback(err.message, true);
  }
});

document.querySelectorAll('[data-email]').forEach((btn) =>
  btn.addEventListener('click', () => {
    $('login-email').value = btn.dataset.email;
    $('login-password').value = '123456';
  })
);

$('btn-logout').addEventListener('click', async () => {
  await api('/api/hu01/logout', { method: 'POST' }).catch(() => {});
  localStorage.removeItem('token');
  state.token = null;
  state.usuario = null;
  $('dashboard-section').classList.add('hidden');
  $('user-bar').classList.add('hidden');
  $('login-section').classList.remove('hidden');
});

$('btn-notifs').addEventListener('click', () => {
  $('notif-panel').classList.toggle('hidden');
});

$('btn-read-all').addEventListener('click', async () => {
  await api('/api/hu10/notificaciones/leer-todas', { method: 'PATCH' });
  await cargarNotificaciones();
});

$('solicitud-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/hu04/solicitudes', {
      method: 'POST',
      body: JSON.stringify({
        cursoId: $('sol-curso').value,
        tipo: $('sol-tipo').value,
        motivo: $('sol-motivo').value,
        soporte: $('sol-soporte').value,
      }),
    });
    $('solicitud-form').reset();
    showFeedback('Solicitud enviada correctamente.');
    await cargarPanelEstudiante();
  } catch (err) {
    showFeedback(err.message, true);
  }
});

$('docente-grupo').addEventListener('change', cargarDatosGrupoDocente);
$('btn-cargar-asis').addEventListener('click', cargarDatosGrupoDocente);

$('asistencia-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const registros = Array.from(document.querySelectorAll('[data-est-asis]')).map((sel) => ({
      estudianteId: sel.dataset.estAsis,
      estado: sel.value,
    }));
    await api('/api/hu05/asistencia', {
      method: 'POST',
      body: JSON.stringify({
        grupoId: $('docente-grupo').value,
        fecha: $('asis-fecha').value,
        registros,
      }),
    });
    showFeedback('Asistencia guardada.');
  } catch (err) {
    showFeedback(err.message, true);
  }
});

$('nota-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/hu06/calificaciones', {
      method: 'POST',
      body: JSON.stringify({
        grupoId: $('docente-grupo').value,
        estudianteId: $('nota-estudiante').value,
        corte: $('nota-corte').value,
        nota: Number($('nota-valor').value),
        peso: Number($('nota-peso').value),
      }),
    });
    showFeedback('Calificación guardada y estudiante notificado.');
    await cargarDatosGrupoDocente();
  } catch (err) {
    showFeedback(err.message, true);
  }
});

$('curso-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/hu08/cursos', {
      method: 'POST',
      body: JSON.stringify({
        codigo: $('curso-codigo').value,
        nombre: $('curso-nombre').value,
        creditos: Number($('curso-creditos').value),
      }),
    });
    $('curso-form').reset();
    showFeedback('Curso creado.');
    await cargarPanelCoordinador();
  } catch (err) {
    showFeedback(err.message, true);
  }
});

$('usuario-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/api/hu09/usuarios', {
      method: 'POST',
      body: JSON.stringify({
        nombre: $('usr-nombre').value,
        correo: $('usr-correo').value,
        password: $('usr-pass').value,
        rol: $('usr-rol').value,
      }),
    });
    $('usuario-form').reset();
    showFeedback('Usuario creado.');
    await cargarPanelAdmin();
  } catch (err) {
    showFeedback(err.message, true);
  }
});

if (state.token) {
  api('/api/hu01/me')
    .then((res) => {
      state.usuario = res.usuario;
      return mostrarDashboard();
    })
    .catch(() => localStorage.removeItem('token'));
}
