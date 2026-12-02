document.addEventListener('DOMContentLoaded', () => {
  const clientes = obtenerClientes();
  const tbody = document.getElementById('listaClientesBody');
  const buscador = document.getElementById('buscador');

  function obtenerBadgeEstado(dias) {
    if (dias >= 90) return 'badge-danger';
    if (dias >= 30) return 'badge-warning';
    return 'badge-success';
  }

  function renderizarTabla(lista) {
    tbody.innerHTML = '';

    if (lista.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" class="empty-state">No se encontraron clientes con ese criterio.</td></tr>`;
      return;
    }

    lista.forEach(cliente => {
      const badgeClass = obtenerBadgeEstado(cliente.diasMora);
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td><strong>#${cliente.numeroCredito}</strong></td>
        <td>
          <strong>${cliente.nombre}</strong><br>
          <small style="color: var(--text-muted);">${cliente.correo}</small>
        </td>
        <td>${cliente.cedula}</td>
        <td>${cliente.tipoCredito}</td>
        <td><strong>${formatearCOP(cliente.saldoMora)}</strong></td>
        <td>${cliente.diasMora} días</td>
        <td><span class="badge ${badgeClass}">${cliente.estadoCredito}</span></td>
        <td>
          <button class="btn" onclick="seleccionarCliente('${cliente.id}')">Gestionar</button>
        </td>
      `;
      tbody.appendChild(fila);
    });
  }

  buscador.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = clientes.filter(c =>
      c.nombre.toLowerCase().includes(texto) ||
      c.cedula.includes(texto) ||
      c.numeroCredito.includes(texto)
    );
    renderizarTabla(filtrados);
  });

  renderizarTabla(clientes);
});

function seleccionarCliente(id) {
  localStorage.setItem('cliente_activo_id', id);
  window.location.href = 'clientes/detalle.html';
}