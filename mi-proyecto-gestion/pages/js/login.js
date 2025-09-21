/* login.js
 - Registro / Login
 - Protección de páginas
 - cerrarSesion()
*/

(function () {
  // Cuentas registradas
  let cuentas = JSON.parse(localStorage.getItem('cuentas')) || [];

  // Registro
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.onsubmit = (e) => {
      e.preventDefault();
      const nombre = document.getElementById('registerName').value.trim();
      const email = document.getElementById('registerEmail').value.trim().toLowerCase();
      const password = document.getElementById('registerPassword').value;

      if (cuentas.find(c => c.email === email)) {
        alert('Este email ya está registrado.');
        return;
      }
      cuentas.push({ nombre, email, password });
      localStorage.setItem('cuentas', JSON.stringify(cuentas));
      alert('Registro exitoso. Inicia sesión.');
      window.location.href = 'login.html';
    };
  }

  // Login
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const user = cuentas.find(c => c.email === email && c.password === password);
      if (!user) {
        alert('Credenciales incorrectas.');
        return;
      }
      localStorage.setItem('usuarioActivo', JSON.stringify(user));
      window.location.href = 'index.html';
    };
  }

  // Protección de páginas internas
  const paginasProtegidas = [
    'index.html','usuarios.html','clientes.html',
    'productos.html','ingresos.html','egresos.html'
  ];
  const current = window.location.pathname.split('/').pop();
  if (paginasProtegidas.includes(current)) {
    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'));
    if (!usuarioActivo) {
      window.location.href = 'login.html';
    }
  }

  // Función global para cerrar sesión
  window.cerrarSesion = function () {
    localStorage.removeItem('usuarioActivo');
    window.location.href = 'login.html';
  };
})();
