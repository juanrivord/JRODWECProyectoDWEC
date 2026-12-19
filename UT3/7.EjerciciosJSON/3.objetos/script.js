fetch("./objetos.json")
  .then(response => {
    if (!response.ok) throw new Error("No se pudo cargar objetos.json");
    return response.json();
  })
  // Al ser asincrono, los datos se usan aqui dentro, cuando ya han llegado
  .then(personaje => {
    console.log("Vida: "+personaje.estadisticas.vida);
    console.log("Zona: "+personaje.posicion.zona);

    personaje.estadisticas.vida-=20;
    personaje.posicion.x+=5;
    personaje.inventario.push("escudo");

    localStorage.setItem("practica_personaje",JSON.stringify(personaje));

    // Recuperamos lo guardado para comprobar los cambios
    console.log("Personaje guardado:", JSON.parse(localStorage.getItem("practica_personaje")));
  })
  .catch(error => console.error("Error en el proceso:", error.message));
