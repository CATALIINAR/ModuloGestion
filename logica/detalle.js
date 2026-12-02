let clienteActual = null;

document.addEventListener('DOMContentLoaded', () => {
  const clienteId = localStorage.getItem('cliente_activo_id');
  const clientes = obtenerClientes();
  clienteActual = clientes.find(c => c.id === clienteId);

  if (!clienteActual) {
    window.location.href = '../index.html';
    return;
  }

  cargarDatosCliente();
  renderizarHistorial();
});

function cargarDatosCliente() {
  document.getElementById('cliNombre').textContent = clienteActual.nombre;
  document.getElementById('cliCedula').textContent = clienteActual.cedula;
  document.getElementById('cliTelefono').textContent = clienteActual.telefono;
  document.getElementById('cliCorreo').textContent = clienteActual.correo;

  document.getElementById('credNumero').textContent = `#${clienteActual.numeroCredito}`;
  document.getElementById('credTipo').textContent = clienteActual.tipoCredito;
  document.getElementById('credSaldo').textContent = formatearCOP(clienteActual.saldoMora);
  document.getElementById('credDias').textContent = `${clienteActual.diasMora} días`;
  
  const badge = document.getElementById('badgeEstado');
  badge.textContent = clienteActual.estadoCredito;
  badge.className = 'badge ' + (clienteActual.diasMora >= 90 ? 'badge-danger' : clienteActual.diasMora >= 30 ? 'badge-warning' : 'badge-success');
}

function renderizarHistorial() {
  const todas = JSON.parse(localStorage.getItem('historial_gestiones')) || {};
  const gestiones = todas[clienteActual.id] || [];
  const tbody = document.getElementById('historialBody');
  const contador = document.getElementById('contadorGestiones');

  contador.textContent = `${gestiones.length} ${gestiones.length === 1 ? 'registro' : 'registros'}`;
  tbody.innerHTML = '';

  if (gestiones.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-state">Aún no hay gestiones registradas para este cliente.</td></tr>`;
    return;
  }

  gestiones.forEach(g => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><small>${g.fechaRegistro}</small></td>
      <td><strong>${g.canal}</strong></td>
      <td>${g.tipificacion}</td>
      <td>${g.motivo}</td>
      <td>${g.telefono}</td>
      <td>${g.tipoAcuerdo}</td>
      <td>${g.fechaAcuerdo}</td>
      <td>${g.resultado}</td>
    `;
    tbody.appendChild(fila);
  });
}