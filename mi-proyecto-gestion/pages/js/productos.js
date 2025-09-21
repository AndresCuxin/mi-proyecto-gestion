// CRUD productos en localStorage
document.addEventListener('DOMContentLoaded', () => {
  let productos = JSON.parse(localStorage.getItem('productos')) || [];

  const tabla = document.getElementById('tablaProductos');
  const modal = document.getElementById('modalProducto');
  const form = document.getElementById('formProducto');
  const titulo = document.getElementById('modalTituloProducto');
  const btnAgregar = document.getElementById('btnAgregarProducto');

  function render() {
    tabla.innerHTML = '';
    productos.forEach((p, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.nombre}</td>
        <td>${Number(p.precio).toFixed(2)}</td>
        <td>${p.stock}</td>
        <td>
          <button onclick="editarProducto(${i})">Editar</button>
          <button onclick="eliminarProducto(${i})">Eliminar</button>
        </td>`;
      tabla.appendChild(tr);
    });
  }

  btnAgregar.onclick = () => {
    titulo.textContent = 'Agregar producto';
    form.reset();
    document.getElementById('productoId').value = '';
    openModal();
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('productoId').value;
    const nombre = document.getElementById('productoNombre').value.trim();
    const precio = parseFloat(document.getElementById('productoPrecio').value) || 0;
    const stock = parseInt(document.getElementById('productoStock').value) || 0;
    if (id === '') productos.push({ nombre, precio, stock });
    else productos[id] = { nombre, precio, stock };
    localStorage.setItem('productos', JSON.stringify(productos));
    closeModal();
    render();
  };

  window.editarProducto = (i) => {
    titulo.textContent = 'Editar producto';
    document.getElementById('productoId').value = i;
    document.getElementById('productoNombre').value = productos[i].nombre;
    document.getElementById('productoPrecio').value = productos[i].precio;
    document.getElementById('productoStock').value = productos[i].stock;
    openModal();
  };

  window.eliminarProducto = (i) => {
    if (confirm('¿Eliminar este producto?')) {
      productos.splice(i, 1);
      localStorage.setItem('productos', JSON.stringify(productos));
      render();
    }
  };

  function openModal() { modal.style.display = 'flex'; }
  window.cerrarModalProducto = function () { closeModal(); };
  function closeModal() { modal.style.display = 'none'; }
  window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  render();
});

