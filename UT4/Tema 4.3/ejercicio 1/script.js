// Constantes utilizadas para la seleccion de elementos
const helpButton = document.querySelector("#show-help");
const submitButton = document.querySelector("#submit");
const help = document.querySelector("#help"); 
const list = document.querySelector("#tasks"); 
const input = document.querySelector("#task-input"); 
const counter = document.querySelector("#counter"); 
const form = document.querySelector("#task-form"); 

// EVENTOS

// Evento que llama a la funcion toggleHelp() al clicar el boton de ayuda
helpButton.addEventListener("click", toggleHelp);
// Evento que llama al log
helpButton.addEventListener("click", logEvent); 
// Evento que llama a updateCounter segun si el input tiene algo o no
input.addEventListener("input", updateCounter); 
updateCounter();
// Evento que llama a la funcion insertTask para añadir una tarea nueva al li, hace una pequeña comprobacion de espacios y de si esta vacio el campo
form.addEventListener("submit", (event) => { 
    event.preventDefault(); 
    const text = input.value.trim(); 
    if (text === "") return; 
    insertTask(text); 
    input.value = ""; 
    updateCounter(); 
});


// FUNCIONES

//Funcion que crea un log del tipo de evento que se esta utilizadno
function logEvent(event) { 
    console.log(event.type);  // click 
}
// Funcion que actualiza el contador y no permite clicar el boton de añadir hasta que hay una entrada valida
function updateCounter() { 
    counter.textContent = "Longitud: " + input.value.trim().length; 
    submitButton.disabled = input.value.trim().length === 0;
} 
// Funcion que controla la visibilidad del .p. de ayuda
function toggleHelp() { 
    help.hidden = !help.hidden; 
    helpButton.setAttribute("aria-expanded", !help.hidden); 
} 
// Funcion que inserta una tarea como .li. en la lista ul
function insertTask(text) { 
    const task = document.createElement("li"); 
    task.textContent = text; 
    list.append(task); 
}