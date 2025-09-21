// egresos.js — CRUD egresos en localStorage (+ total)
document.addEventListener('DOMContentLoaded', () => {
  let egresos = JSON.parse(localStorage.getItem('egresos')) || [];

  const tabla = document.getElementById('tablaEgresos');
  const totalEl = document.getElementById('totalEgresos');
  const modal = document.getElementById('modalEgreso');
  const form = document.getElementById('formEgreso');
  const titulo = document.getElementById('modalTituloEgreso');
  const btnAgregar = document.getElementById('btnAgregarEgreso');

  function render() {
    tabla.innerHTML = '';
    let total = 0;
    egresos.forEach((r, i) => {
      total += Number(r.monto) || 0;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${r.fecha}</td>
        <td>${r.descripcion}</td>
        <td>${Number(r.monto).toFixed(2)}</td>
        <td>
          <button onclick="editarEgreso(${i})">Editar</button>
          <button onclick="eliminarEgreso(${i})">Eliminar</button>
        </td>`;
      tabla.appendChild(tr);
    });
    totalEl.textContent = total.toFixed(2);
  }

  btnAgregar.onclick = () => {
    titulo.textContent = 'Agregar egreso';
    form.reset();
    document.getElementById('egresoId').value = '';
    openModal();
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('egresoId').value;
    const fecha = document.getElementById('egresoFecha').value;
    const descripcion = document.getElementById('egresoDescripcion').value.trim();
    const monto = parseFloat(document.getElementById('egresoMonto').value) || 0;
    if (id === '') egresos.push({ fecha, descripcion, monto });
    else egresos[id] = { fecha, descripcion, monto };
    localStorage.setItem('egresos', JSON.stringify(egresos));
    closeModal();
    render();
  };

  window.editarEgreso = (i) => {
    titulo.textContent = 'Editar egreso';
    document.getElementById('egresoId').value = i;
    document.getElementById('egresoFecha').value = egresos[i].fecha;
    document.getElementById('egresoDescripcion').value = egresos[i].descripcion;
    document.getElementById('egresoMonto').value = egresos[i].monto;
    openModal();
  };

  window.eliminarEgreso = (i) => {
    if (confirm('¿Eliminar este egreso?')) {
      egresos.splice(i, 1);
      localStorage.setItem('egresos', JSON.stringify(egresos));
      render();
    }
  };

  function openModal() { modal.style.display = 'flex'; }
  window.cerrarModalEgreso = function () { closeModal(); };
  function closeModal() { modal.style.display = 'none'; }
  window.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  render();
});
