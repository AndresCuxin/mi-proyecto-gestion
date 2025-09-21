// clientes.js — CRUD clientes en localStorage
document.addEventListener('DOMContentLoaded', () => {
  let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

  const tabla = document.getElementById('tablaClientes');
  const modal = document.getElementById('modalCliente');
  const form = document.getElementById('formCliente');
  const titulo = document.getElementById('modalTituloCliente');
  const btnAgregar = document.getElementById('btnAgregarCliente');

  // Renderizar tabla
  function render() {
    tabla.innerHTML = '';
    clientes.forEach((c, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${c.nombre}</td>
        <td>${c.telefono}</td>
        <td>${c.direccion || ''}</td>
        <td>
          <button class="btn-editar" onclick="editarCliente(${i})">
            <i class="fa fa-edit"></i> Editar
          </button>
          <button class="btn-eliminar" onclick="eliminarCliente(${i})">
            <i class="fa fa-trash"></i> Eliminar
          </button>
        </td>`;
      tabla.appendChild(tr);
    });
  }

  // Abrir modal agregar cliente
  btnAgregar.onclick = () => {
    titulo.textContent = 'Agregar cliente';
    form.reset();
    document.getElementById('clienteId').value = '';
    openModal();
  };

  // Guardar cliente
  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('clienteId').value;
    const nombre = document.getElementById('clienteNombre').value.trim();
    const telefono = document.getElementById('clienteTelefono').value.trim();
    const direccionInput = document.getElementById('clienteDireccion');
    const direccion = direccionInput ? direccionInput.value.trim() : '';

    if (id === '') {
      clientes.push({ nombre, telefono, direccion });
    } else {
      clientes[id] = { nombre, telefono, direccion };
    }

    localStorage.setItem('clientes', JSON.stringify(clientes));
    closeModal();
    render();
  };

  // Editar cliente
  window.editarCliente = (i) => {
    titulo.textContent = 'Editar cliente';
    document.getElementById('clienteId').value = i;
    document.getElementById('clienteNombre').value = clientes[i].nombre;
    document.getElementById('clienteTelefono').value = clientes[i].telefono;
    const direccionInput = document.getElementById('clienteDireccion');
    if (direccionInput) direccionInput.value = clientes[i].direccion || '';
    openModal();
  };

  // Eliminar cliente
  window.eliminarCliente = (i) => {
    if (confirm('¿Eliminar este cliente?')) {
      clientes.splice(i, 1);
      localStorage.setItem('clientes', JSON.stringify(clientes));
      render();
    }
  };

  // Abrir modal
  function openModal() { modal.style.display = 'flex'; }
  // Cerrar modal
  function closeModal() { modal.style.display = 'none'; }
  window.cerrarModalCliente = closeModal;

  // Cerrar modal al hacer click fuera del contenido
  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Inicializa la tabla
  render();
});
