const CLIENTES_INICIALES = [
  {
    id: "1",
    nombre: "Juan Pérez",
    correo: "juan@example.com",
    telefono: "3002657867",
    cedula: "123456789",
    numeroCredito: "001",
    tipoCredito: "Consumo",
    saldoMora: 500000,
    diasMora: 90,
    estadoCredito: "Judicializado"
  },
  {
    id: "2",
    nombre: "María Fernanda Gómez",
    correo: "mfgomez@example.com",
    telefono: "3104589632",
    cedula: "1020789456",
    numeroCredito: "002",
    tipoCredito: "Libre Inversión",
    saldoMora: 1250000,
    diasMora: 45,
    estadoCredito: "Cobro Prejurídico"
  },
  {
    id: "3",
    nombre: "Carlos Andrés Rodríguez",
    correo: "carlos.rod@example.com",
    telefono: "3209876543",
    cedula: "79854123",
    numeroCredito: "003",
    tipoCredito: "Vehículo",
    saldoMora: 3400000,
    diasMora: 120,
    estadoCredito: "Judicializado"
  },
  {
    id: "4",
    nombre: "Laura Sofía Martínez",
    correo: "laura.martinez@example.com",
    telefono: "3157418529",
    cedula: "52963852",
    numeroCredito: "004",
    tipoCredito: "Tarjeta de Crédito",
    saldoMora: 280000,
    diasMora: 15,
    estadoCredito: "Mora Temprana"
  }
];

// Formateador de moneda en Pesos Colombianos
function formatearCOP(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(valor);
}

// Obtener clientes desde localStorage o inicializarlos
function obtenerClientes() {
  const guardados = localStorage.getItem('clientes_mora');
  if (!guardados) {
    localStorage.setItem('clientes_mora', JSON.stringify(CLIENTES_INICIALES));
    return CLIENTES_INICIALES;
  }
  return JSON.parse(guardados);
}