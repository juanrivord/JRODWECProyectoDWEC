// 1.Añade un tercer curso. Muestra el nivel como texto en cada ficha y conserva el dato en dataset.
// 2.Crea un array con los cursos que tienen plazas y pásalo a renderizarCursos().
// 3.Selecciona un botón, localiza su ficha con closest() y lee su nivel.
// Cambia el aspecto de .completo en style.css.
// 4.Comprueba que alternar entre el catálogo completo y el filtrado mantiene una ficha por curso.


// Punto 1
const cursos = [
    { titulo: "Curso DOM", plazas: 0, nivel: "intermedio" },
    { titulo: "Curso CSS", plazas: 5, nivel: "inicial" },
    { titulo: "Curso HTML", plazas: 3, nivel: "inicial" },
    { titulo: "Curso JavaScript", plazas: 8, nivel: "intermedio" },
    { titulo: "Curso TypeScript", plazas: 0, nivel: "avanzado" },
    { titulo: "Curso React", plazas: 2, nivel: "avanzado" },
    { titulo: "Curso Node.js", plazas: 4, nivel: "intermedio" },
    { titulo: "Curso Git", plazas: 0, nivel: "inicial" },
    { titulo: "Curso Accesibilidad web", plazas: 6, nivel: "intermedio" }
];

function crearFicha(curso) {
    const ficha = document.createElement("article");
    ficha.classList.add("curso");
    ficha.dataset.nivel = curso.nivel;

    const titulo = document.createElement("h2");
    titulo.textContent = curso.titulo;

    const estado = document.createElement("p");
    const completo = curso.plazas === 0;
    estado.textContent = completo ? "Curso completo" : "Plazas disponibles: " + curso.plazas;
    ficha.classList.toggle("completo", completo);

    const nivel = document.createElement("p");
    nivel.textContent = "Dificultad: "+ curso.nivel;

    const boton = document.createElement("button");
    boton.type = "button"; boton.textContent = "Inscribirme";
    boton.disabled = completo;

    ficha.append(titulo, estado, nivel, boton);
    return ficha;
}

function renderizarCursos(cursos) {
    const catalogo = document.querySelector("#catalogo");
    const aviso = document.querySelector("#sin-cursos");

    // Vaciamos el catálogo para no duplicar cursos
    catalogo.replaceChildren();

    for (const curso of cursos) {
        catalogo.append(crearFicha(curso));
    }

    aviso.hidden = cursos.length > 0;
}


// Punto 2
function sacarCursosConPlazas(cursos) {
    const cursosConPlazas = [];

    for (const curso of cursos) {
        if (curso.plazas > 0) {
            cursosConPlazas.push(curso);
        }
    }

    return cursosConPlazas;
}


const cursosConPlazas = sacarCursosConPlazas(cursos);



// Punto 3
document.querySelector("#catalogo").addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (!boton) return;

    const ficha = boton.closest(".curso");
    const tituloCurso = ficha.querySelector("h2").textContent;
    console.log(`${tituloCurso} -> nivel: ${ficha.dataset.nivel}`);
});




// Punto 4
function mostrarYComprobar(lista, nombre) {
    renderizarCursos(lista);
    const fichas = document.querySelectorAll(".curso").length;
    const correcto = fichas === lista.length;
    console.log(`${nombre}: ${fichas} fichas / ${lista.length} cursos -> ${correcto ? "OK" : "ERROR"}`);
}


document.querySelector("#ver-todos").addEventListener("click", () => {
    mostrarYComprobar(cursos, "Catálogo completo");
});


document.querySelector("#ver-con-plazas").addEventListener("click", () => {
    mostrarYComprobar(cursosConPlazas, "Con plazas");
});



mostrarYComprobar(cursos, "Catálogo completo");
mostrarYComprobar(cursosConPlazas, "Con plazas");
mostrarYComprobar(cursos, "Catálogo completo");
mostrarYComprobar(cursosConPlazas, "Con plazas");
mostrarYComprobar(cursos, "Catálogo completo");
