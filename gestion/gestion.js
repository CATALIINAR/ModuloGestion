let clienteActual = null;

document.addEventListener('DOMContentLoaded', () => {
  const clienteId = localStorage.getItem('cliente_activo_id');
  const clientes = obtenerClientes();
  clienteActual = clientes.find(c => c.id === clienteId);

  if (!clienteActual) {
    window.location.href = '../index.html';
    return;
  }

  document.getElementById('resumenNombre').textContent = clienteActual.nombre;
  document.getElementById('resumenCredito').textContent = `#${clienteActual.numeroCredito} (${clienteActual.tipoCredito})`;
  document.getElementById('resumenSaldo').textContent = formatearCOP(clienteActual.saldoMora);
  document.getElementById('resumenEstado').textContent = clienteActual.estadoCredito;
  
  document.getElementById('telefono').value = clienteActual.telefono;
});

function guardarGestion(event) {
  event.preventDefault();

  const nuevaGestion = {
    fechaRegistro: new Date().toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }),
    canal: document.getElementById('canal').value,
    tipificacion: document.getElementById('tipificacion').value,
    motivo: document.getElementById('motivo').value,
    telefono: document.getElementById('telefono').value,
    tipoAcuerdo: document.getElementById('tipoAcuerdo').value,
    fechaAcuerdo: document.getElementById('fecha').value || 'N/A',
    resultado: document.getElementById('resultado').value.trim()
  };

  const todas = JSON.parse(localStorage.getItem('historial_gestiones')) || {};
  if (!todas[clienteActual.id]) {
    todas[clienteActual.id] = [];
  }
  todas[clienteActual.id].unshift(nuevaGestion);
  localStorage.setItem('historial_gestiones', JSON.stringify(todas));

  // Como gestion.html y detalle.html están ambos en clientes/, la ruta es directa
  window.location.href = 'detalle.html';
}