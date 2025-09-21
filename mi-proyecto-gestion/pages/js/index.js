// index.js — mostrar nombre en dashboard
document.addEventListener('DOMContentLoaded', () => {
  const usuario = JSON.parse(localStorage.getItem('usuarioActivo'));
  if (usuario) {
    const el = document.getElementById('usuarioNombre');
    if (el) el.textContent = usuario.nombre;
    const el2 = document.getElementById('usuarioNombreMain');
    if (el2) el2.textContent = usuario.nombre;
  }
});
