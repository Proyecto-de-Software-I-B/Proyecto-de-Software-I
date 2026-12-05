document.addEventListener('DOMContentLoaded', () => {
  const CLAVE_STORAGE = 'divina_selva_reservas';
  const formulario = document.getElementById('form-reserva');
  const contenedorCitas = document.getElementById('contenedor-citas');
  const alerta = document.getElementById('mensaje-alerta');
  const inputFecha = document.getElementById('fecha');

  // Bloquear fechas anteriores al día actual
  const hoy = new Date().toISOString().split('T')[0];
  inputFecha.setAttribute('min', hoy);

  // Obtener reservas almacenadas
  function obtenerReservas() {
    const datos = localStorage.getItem(CLAVE_STORAGE);
    return datos ? JSON.parse(datos) : [];
  }

  // Guardar arreglo actualizado en localStorage
  function guardarReservas(reservas) {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(reservas));
  }

  // Mostrar notificaciones visuales
  function mostrarAlerta(texto, tipo) {
    alerta.textContent = texto;
    alerta.className = `alerta ${tipo}`;
    setTimeout(() => {
      alerta.className = 'alerta';
    }, 4000);
  }

  // Renderizar citas en pantalla
  function renderizarCitas() {
    const reservas = obtenerReservas();
    contenedorCitas.innerHTML = '';

    if (reservas.length === 0) {
      contenedorCitas.innerHTML = '<p>No tienes citas agendadas actualmente.</p>';
      return;
    }

    reservas.forEach((cita) => {
      const tarjeta = document.createElement('div');
      tarjeta.className = 'tarjeta-cita';
      tarjeta.innerHTML = `
        <div>
          <strong>${cita.servicio}</strong><br>
          <span>Cliente: ${cita.nombre} (${cita.telefono})</span><br>
          <span>Fecha: <b>${cita.fecha}</b> | Hora: <b>${cita.hora}</b></span>
          ${cita.notas ? `<br><small>Notas: ${cita.notas}</small>` : ''}
        </div>
        <button class="btn-cancelar" data-id="${cita.id}">Cancelar</button>
      `;
      contenedorCitas.appendChild(tarjeta);
    });

    // Eventos para cancelar cita
    document.querySelectorAll('.btn-cancelar').forEach((boton) => {
      boton.addEventListener('click', (e) => {
        const idEliminar = Number(e.target.getAttribute('data-id'));
        eliminarReserva(idEliminar);
      });
    });
  }

  // Eliminar una reserva por ID
  function eliminarReserva(id) {
    const reservasActualizadas = obtenerReservas().filter((cita) => cita.id !== id);
    guardarReservas(reservasActualizadas);
    renderizarCitas();
    mostrarAlerta('La cita ha sido cancelada correctamente.', 'exito');
  }

  // Registrar nueva reserva
  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const servicio = document.getElementById('servicio').value;
    const fecha = inputFecha.value;
    const hora = document.getElementById('hora').value;
    const notas = document.getElementById('notas').value.trim();

    const reservas = obtenerReservas();

    // Validar que no exista otra cita en la misma fecha y hora
    const horarioOcupado = reservas.some(
      (cita) => cita.fecha === fecha && cita.hora === hora
    );

    if (horarioOcupado) {
      mostrarAlerta('Ese horario ya está reservado para la fecha seleccionada. Elige otra hora.', 'error');
      return;
    }

    const nuevaReserva = {
      id: Date.now(),
      nombre,
      telefono,
      servicio,
      fecha,
      hora,
      notas
    };

    reservas.push(nuevaReserva);
    guardarReservas(reservas);
    formulario.reset();
    renderizarCitas();
    mostrarAlerta('¡Cita reservada y guardada con éxito!', 'exito');
  });

  // Cargar citas existentes al abrir la página
  renderizarCitas();
});
