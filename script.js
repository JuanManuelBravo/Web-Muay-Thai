document.addEventListener("DOMContentLoaded", () => {

const contenedor = document.getElementById("contenedor-productos");
const carritoLista = document.getElementById("lista-carrito");
const totalHTML = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// 🥊 PRODUCTOS KICKBOXING
const productos = [
  {
    id: 1,
    title: "Guantes de Boxeo",
    price: 15000,
    image: "https://mall.icbc.com.ar/37263874-large_default/guantes-de-boxeo-16oz-proyec-sparring-forza-muay-thai-kick-boxing.jpg"
  },
  {
    id: 2,
    title: "Vendas",
    price: 3500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcXjLKBpnQ0-1tTeI9ImyW_cMjt2GJdae4lG2FA2zDdlP2vkageUp8l8Y&s=10"
  },
  {
    id: 3,
    title: "Cabezal Protector",
    price: 18000,
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_917801-MLA97187626850_112025-F.webp"
  },
  {
    id: 4,
    title: "Tibiales",
    price: 22000,
    image: "https://http2.mlstatic.com/D_NQ_NP_2X_720522-MLA101554496019_122025-F.webp"
  }
];

// MOSTRAR PRODUCTOS
function mostrarProductos() {
  contenedor.innerHTML = "";

  productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("card-producto");

    div.innerHTML = `
      <img src="${prod.image}">
      <h4>${prod.title}</h4>
      <p>$${prod.price}</p>
      <button>Agregar al carrito</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      agregarCarrito(prod);
    });

    contenedor.appendChild(div);
  });
}

// AGREGAR
function agregarCarrito(prod) {
  const existe = carrito.find(p => p.id === prod.id);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({ ...prod, cantidad: 1 });
  }

  guardar();
  renderCarrito();
}

// GUARDAR
function guardar() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// RENDER
function renderCarrito() {
  carritoLista.innerHTML = "";

  let total = 0;

  carrito.forEach(prod => {
    total += prod.price * prod.cantidad;

    const div = document.createElement("div");

    div.innerHTML = `
      <p>${prod.title} x${prod.cantidad} - $${prod.price}</p>
      <button>Eliminar</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      eliminar(prod.id);
    });

    carritoLista.appendChild(div);
  });

  totalHTML.innerText = "Total: $" + total;
}

// ELIMINAR
function eliminar(id) {
  carrito = carrito.filter(p => p.id !== id);
  guardar();
  renderCarrito();
}

// INICIAR
mostrarProductos();
renderCarrito();

});