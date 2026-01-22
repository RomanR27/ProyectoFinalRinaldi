let carrito = [];

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  renderCarrito();
}

function renderCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";

  carrito.forEach((prod, index) => {
    const item = document.createElement("p");
    item.textContent = `${prod.nombre} - $${prod.precio}`;
    lista.appendChild(item);
  });

  actualizarTotal();
}

function actualizarTotal() {
  const total = carrito.reduce((acc, prod) => acc + prod.precio, 0);
  document.getElementById("total").textContent = total;
}

function finalizarCompra() {
  if (carrito.length === 0) {
    Swal.fire("El carrito está vacío");
    return;
  }

  Swal.fire({
    title: "Compra realizada",
    text: "Gracias por comprar en nuestra zapatería",
    icon: "success"
  });

  carrito = [];
  renderCarrito();
}
