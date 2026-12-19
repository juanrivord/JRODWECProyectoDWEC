fetch("./tienda.json")
  .then(response => {
    if (!response.ok) throw new Error("No se pudo cargar tienda.json");
    return response.json();
  })
  .then(datos => {
    console.log("Tienda: "+datos.tienda);

    // Listado de productos
    datos.productos.forEach(producto => {
      console.log(producto.nombre+" - Precio: "+producto.precio+" - Stock: "+producto.stock);
    });

    // Productos que se pueden comprar
    const disponibles = datos.productos.filter(producto => producto.stock > 0);
    console.log("Disponibles: "+disponibles.map(producto => producto.nombre).join(", "));

    // Valor total del stock
    const total = datos.productos.reduce((suma, producto) => suma + producto.precio * producto.stock, 0);
    console.log("Valor del stock: "+total);

    // Compra de una unidad del producto con id 1
    const comprado = datos.productos.find(producto => producto.id === 1);
    if (comprado && comprado.stock > 0) {
      comprado.stock--;
      console.log("Comprado: "+comprado.nombre+" - Stock restante: "+comprado.stock);
    }

    localStorage.setItem("practica_tienda",JSON.stringify(datos));
  })
  .catch(error => console.error("Error en el proceso:", error.message));
