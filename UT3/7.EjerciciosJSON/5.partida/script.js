fetch("./partida.json")
  .then(response => {
    if (!response.ok) throw new Error("No se pudo cargar partida.json");
    return response.json();
  })
  .then(partida => {
    console.log("Partida: "+partida.nombre+" - Dificultad: "+partida.config.dificultad);

    // Listado de jugadores con su inventario
    partida.jugadores.forEach(jugador => {
      const objetos = jugador.inventario.map(objeto => objeto.nombre+" x"+objeto.cantidad);
      console.log(jugador.nombre
        + " - Vida: "+jugador.stats.vida
        + " - Nivel: "+jugador.stats.nivel
        + " - Inventario: "+(objetos.join(", ") || "vacío"));
    });

    // Cambios en la partida
    partida.config.sonido = false;
    const steve = partida.jugadores.find(jugador => jugador.nombre === "Steve");
    if (steve) {
      steve.stats.nivel++;
      steve.inventario.push({ nombre: "escudo", cantidad: 1 });
    }

    localStorage.setItem("practica_partida",JSON.stringify(partida));

    // Recuperamos lo guardado para comprobar los cambios
    console.log("Partida guardada:", JSON.parse(localStorage.getItem("practica_partida")));
  })
  .catch(error => console.error("Error en el proceso:", error.message));
