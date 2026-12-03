// Constantes utilizadas para la seleccion de elementos
const helpButton = document.querySelector("#show-help");
const submitButton = document.querySelector("#submit");
const help = document.querySelector("#help"); 
const list = document.querySelector("#tasks"); 
const input = document.querySelector("#task-input"); 
const counter = document.querySelector("#counter"); 
const form = document.querySelector("#task-form"); 


// Funcion que controla la visibilidad del .p. de ayuda
function toggleHelp() { 
    help.hidden = !help.hidden; 
    helpButton.setAttribute("aria-expanded", !help.hidden); 
} 

// Evento que llama a la funcion toggleHelp() al clicar el boton de ayuda
helpButton.addEventListener("click", toggleHelp);



function logEvent(event) { 
    console.log(event.type);  // click 
    }
helpButton.addEventListener("click", logEvent); 
//Para retirarla más tarde: 
// helpButton.removeEventListener("click", logEvent);



// Funcion que actualiza el contador y no permite clicar el boton de añadir hasta que hay una entrada valida
function updateCounter() { 

    counter.textContent = "Longitud: " + input.value.trim().length; 

    if(input.value.trim().length <= 0) {
        submitButton.disabled = true;
    } else{
        submitButton.disabled = false;
    }
} 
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

// Funcion que inserta una tarea como .li. en la lista ul
function insertTask(text) { 
    const task = document.createElement("li"); 
    task.textContent = text; 
    list.append(task); 
}