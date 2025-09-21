// ingresos.js — CRUD ingresos en localStorage (+ total)
document.addEventListener('DOMContentLoaded', () => {
  let ingresos = JSON.parse(localStorage.getItem('ingresos')) || [];

  const tabla = document.getElementById('tablaIngresos');
  const totalEl = document.getElementById('totalIngresos');
  const modal = document.getElementById('modalIngreso');
  const form = document.getElementById('formIngreso');
  const titulo = document.getElementById('modalTituloIngreso');
  const btnAgregar = document.getElementById('btnAgregarIngreso');

  function render() {
    tabla.innerHTML = '';
    let total = 0;
    ingresos.forEach((r, i) => {
      total += Number(r.monto) || 0;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${r.fecha}</td>
        <td>${r.descripcion}</td>
        <td>${Number(r.monto).toFixed(2)}</td>
        <td>
          <button onclick="editarIngreso(${i})">Editar</button>
          <button onclick="eliminarIngreso(${i})">Eliminar</button>
        </td>`;
      tabla.appendChild(tr);
    });
    totalEl.textContent = total.toFixed(2);
  }

  btnAgregar.onclick = () => {
    titulo.textContent = 'Agregar ingreso';
    form.reset();
    document.getElementById('ingresoId').value = '';
    openModal();
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('ingresoId').value;
    const fecha = document.getElementById('ingresoFecha').value;
    const descripcion = document.getElementById('ingresoDescripcion').value.trim();
    const monto = parseFloat(document.getElementById('ingresoMonto').value) || 0;
    if (id === '') ingresos.push({ fecha, descripcion, monto });
    else ingresos[id] = { fecha, descripcion, monto };
    localStorage.setItem('ingresos', JSON.stringify(ingresos));
    closeModal();
    render();
  };

  window.editarIngreso = (i) => {
    titulo.textContent = 'Editar ingreso';
    document.getElementById('ingresoId').value = i;
    document.getElementById('ingresoFecha').value = ingresos[i].fecha;
    document.getElementById('ingresoDescripcion').value = ingresos[i].descripcion;
    document.getElementById('ingresoMonto').value = ingresos[i].monto;
    openModal();
  };

  window.eliminarIngreso = (i) => {
    if (confirm('¿Eliminar este ingreso?')) {
      ingresos.splice(i, 1);
      localStorage.setItem('ingresos', JSON.stringify(ingresos));
      render();
    }
  };

  function openModal() { modal.style.display = 'flex'; }
  window.cerrarModalIngreso = function () { closeModal(); };
  function closeModal() { modal.style.display = 'none'; }
  window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  render();
});
