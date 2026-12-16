const productos = [
  { id: 1, nombre: "Pan de Pascua", descripcion: "Con frutas confitadas", precio: 8000, categoria: "bolleria", color: "#F1DFD3" },
  { id: 2, nombre: "Torta de frambuesa", descripcion: "Para 12 personas", precio: 28000, categoria: "tortas", color: "#E8B4BC" },
  { id: 3, nombre: "Galletas navideñas", descripcion: "Caja de 12 unidades", precio: 9500, categoria: "galletas", color: "#C9D6C9" },
  { id: 4, nombre: "Torta de mil hojas", descripcion: "Con manjar casero", precio: 24000, categoria: "tortas", color: "#F1DFD3" },
  { id: 5, nombre: "Rollitos de canela", descripcion: "Bandeja de 6 unidades", precio: 7500, categoria: "bolleria", color: "#E8B4BC" },
  { id: 6, nombre: "Galletas de jengibre", descripcion: "Decoradas a mano", precio: 8500, categoria: "galletas", color: "#C9D6C9" }
];
const contenedor = document.getElementById("lista-productos");
const filtros = document.getElementById("filtros");

function formatearPrecio(valor) {
  return "$" + valor.toLocaleString("es-CL");
}

function mostrarProductos(categoria) {
  const lista = categoria === "todos"
    ? productos
    : productos.filter(p => p.categoria === categoria);

  contenedor.innerHTML = lista.map(p => `
    <div class="col-6 col-lg-4">
      <article class="tarjeta">
        <div class="tarjeta-img" style="background:${p.color}"></div>
        <h3>${p.nombre}</h3>
        <p class="descripcion">${p.descripcion}</p>
        <div class="tarjeta-pie">
          <span class="precio">${formatearPrecio(p.precio)}</span>
          <button class="btn-agregar" data-id="${p.id}">Agregar</button>
        </div>
      </article>
    </div>
  `).join("");
}

filtros.addEventListener("click", (e) => {
  const boton = e.target.closest(".filtro");
  if (!boton) return;

  document.querySelectorAll(".filtro").forEach(f => f.classList.remove("activo"));
  boton.classList.add("activo");
  mostrarProductos(boton.dataset.categoria);
});

mostrarProductos("todos");