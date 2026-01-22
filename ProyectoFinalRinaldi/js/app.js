fetch("./data/productos.json")
  .then(response => response.json())
  .then(data => {
    productos = data;
    renderProductos();
  })
  .catch(error => {
    Swal.fire("Error al cargar los productos");
  });
