function aplicarTema(tema) {
  document.documentElement.setAttribute('data-theme', tema);
  const btnTema = document.getElementById('btnTema');
  if (btnTema) {
    btnTema.textContent = tema === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Oscuro';
  }
}

// 1. Aplicar inmediatamente al cargar el script
const temaInicial = localStorage.getItem('tema_sistema') || 'light';
aplicarTema(temaInicial);

// 2. Configurar el botón cuando cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
  const temaActual = localStorage.getItem('tema_sistema') || 'light';
  aplicarTema(temaActual);

  const btnTema = document.getElementById('btnTema');
  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const esOscuro = document.documentElement.getAttribute('data-theme') === 'dark';
      const nuevoTema = esOscuro ? 'light' : 'dark';
      localStorage.setItem('tema_sistema', nuevoTema);
      aplicarTema(nuevoTema);
    });
  }
});

// 3. Sincronizar en tiempo real si hay otras pestañas abiertas
window.addEventListener('storage', (event) => {
  if (event.key === 'tema_sistema' && event.newValue) {
    aplicarTema(event.newValue);
  }
});