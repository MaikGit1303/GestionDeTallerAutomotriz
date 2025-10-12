// Datos simulados por ahora (puedes cambiar por fetch() cuando el backend esté listo)
let clientes = [
  { id: 1, nombre: "Carlos Gómez", telefono: "3001234567", correo: "carlos@gmail.com" },
  { id: 2, nombre: "María López", telefono: "3207654321", correo: "maria@gmail.com" }
];

const tabla = document.getElementById("tablaClientes");
const form = document.getElementById("formCliente");

function renderClientes() {
  tabla.innerHTML = "";
  clientes.forEach(c => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${c.id}</td>
      <td>${c.nombre}</td>
      <td>${c.telefono}</td>
      <td>${c.correo}</td>
      <td>
        <button onclick="editarCliente(${c.id})">✏️</button>
        <button onclick="eliminarCliente(${c.id})">🗑️</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();

  if (nombre && telefono && correo) {
    const nuevo = {
      id: clientes.length ? clientes[clientes.length - 1].id + 1 : 1,
      nombre,
      telefono,
      correo
    };
    clientes.push(nuevo);
    renderClientes();
    form.reset();
  }
});

function eliminarCliente(id) {
  clientes = clientes.filter(c => c.id !== id);
  renderClientes();
}

function editarCliente(id) {
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return;

  const nuevoNombre = prompt("Nuevo nombre:", cliente.nombre);
  const nuevoTelefono = prompt("Nuevo teléfono:", cliente.telefono);
  const nuevoCorreo = prompt("Nuevo correo:", cliente.correo);

  if (nuevoNombre && nuevoTelefono && nuevoCorreo) {
    cliente.nombre = nuevoNombre;
    cliente.telefono = nuevoTelefono;
    cliente.correo = nuevoCorreo;
    renderClientes();
  }
}

renderClientes();
