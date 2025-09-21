// usuarios.js — CRUD completo mostrando contraseñas como puntitos
document.addEventListener('DOMContentLoaded', () => {
  let usuarios = JSON.parse(localStorage.getItem('cuentas')) || [];

  const tabla = document.getElementById('tablaUsuarios');
  const modal = document.getElementById('modal');
  const form = document.getElementById('formUsuario');
  const titulo = document.getElementById('modalTitulo');
  const btnAgregar = document.getElementById('btnAgregar');
  const btnCancelar = document.getElementById('btnCancelar'); // Botón cancelar

  function render() {
    tabla.innerHTML = '';
    usuarios.forEach((u, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${u.nombre}</td>
        <td>${u.email}</td>
        <td>${'•'.repeat(u.password.length)}</td>
        <td>
          <button onclick="editarUsuario(${i})">Editar</button>
          <button onclick="eliminarUsuario(${i})">Eliminar</button>
        </td>`;
      tabla.appendChild(tr);
    });
  }

  // Botón agregar usuario
  btnAgregar.onclick = () => {
    titulo.textContent = 'Agregar usuario';
    form.reset();
    document.getElementById('usuarioId').value = '';
    openModal();
  };

  // Guardar usuario (nuevo o editar)
  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('usuarioId').value;
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    if (!nombre || !email || !password) {
      alert('Todos los campos son obligatorios.');
      return;
    }

    if (id === '') {
      usuarios.push({ nombre, email, password });
    } else {
      usuarios[id] = { nombre, email, password };
    }

    localStorage.setItem('cuentas', JSON.stringify(usuarios));
    closeModal();

    // Recargar la página para que se vean los cambios
    location.reload();
  };

  // Editar usuario
  window.editarUsuario = (i) => {
    titulo.textContent = 'Editar usuario';
    document.getElementById('usuarioId').value = i;
    document.getElementById('nombre').value = usuarios[i].nombre;
    document.getElementById('email').value = usuarios[i].email;
    document.getElementById('password').value = usuarios[i].password;
    openModal();
  };

  // Eliminar usuario
  window.eliminarUsuario = (i) => {
    if (confirm('¿Eliminar este usuario?')) {
      usuarios.splice(i, 1);
      localStorage.setItem('cuentas', JSON.stringify(usuarios));
      render();
    }
  };

  // Funciones del modal
  function openModal() { modal.style.display = 'flex'; }

  window.closeModal = function () { 
    modal.style.display = 'none'; 
  }

  // Botón cancelar cierra modal y deja la página en blanco
  if (btnCancelar) {
    btnCancelar.onclick = () => {
      closeModal(); // Oculta el modal
      // Redirige a about:blank para simular "cerrar la pestaña"
      window.location.href = "about:blank";
    };
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  render();
});
