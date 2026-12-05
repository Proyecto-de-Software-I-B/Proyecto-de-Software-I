const productos = [
  {
    id: 1,
    nombre: "Jabón de Cúrcuma y Miel",
    categoria: "jabones",
    precio: 14000,
    descripcion: "Limpieza suave e hidratante en lote pequeño.",
    imagen: "https://via.placeholder.com/400x250?text=Jabon+Curcuma"
  },
  {
    id: 2,
    nombre: "Bálsamo Labial de Karité",
    categoria: "cosmetica",
    precio: 12000,
    descripcion: "Nutrición intensiva con manteca natural y aceites vegetales.",
    imagen: "https://via.placeholder.com/400x250?text=Balsamo+Karite"
  },
  {
    id: 3,
    nombre: "Manillera Tejida a Mano",
    categoria: "accesorios",
    precio: 18000,
    descripcion: "Diseño artesanal resistente con detalles tradicionales.",
    imagen: "https://via.placeholder.com/400x250?text=Accesorio+Artesanal"
  },
  {
    id: 4,
    nombre: "Jabón Exfoliante de Café",
    categoria: "jabones",
    precio: 15000,
    descripcion: "Renovación cutánea con grano molido fino.",
    imagen: "https://via.placeholder.com/400x250?text=Jabon+Cafe"
  }
];

const contenedor = document.getElementById("contenedor-catalogo");
const botonesFiltro = document.querySelectorAll(".filtro-btn");

function formatearCOP(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);
}

function renderizarProductos(categoriaSeleccionada = "todos") {
  const filtrados =
    categoriaSeleccionada === "todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaSeleccionada);

  contenedor.innerHTML = filtrados
    .map(
      (prod) => `
      <article class="tarjeta-producto">
        <img src="${prod.imagen}" alt="${prod.nombre}" />
        <div class="tarjeta-cuerpo">
          <span class="categoria-tag">${prod.categoria}</span>
          <h2 class="tarjeta-titulo">${prod.nombre}</h2>
          <p class="tarjeta-desc">${prod.descripcion}</p>
          <span class="tarjeta-precio">${formatearCOP(prod.precio)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

botonesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    renderizarProductos(btn.dataset.categoria);
  });
});

renderizarProductos();