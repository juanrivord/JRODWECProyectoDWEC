// Constantes utilizadas para la seleccion de elementos
const helpButton = document.querySelector("#show-help");
const help = document.querySelector("#help"); 
const dialog = document.querySelector("#task-dialog"); 
const openButton = document.querySelector("#open-task"); 
const cancelButton = document.querySelector("#cancel-task"); 
const form = document.querySelector("#task-form"); 
const input = document.querySelector("#task-input"); 
const list = document.querySelector("#tasks"); 

// EVENTOS

// Evento que muestra u oculta la ayuda
helpButton.addEventListener("click", () => { 
    help.hidden = !help.hidden; 
    helpButton.setAttribute("aria-expanded", !help.hidden); 
});

// Evento que abre el dialogo con el formulario vacio
openButton.addEventListener("click", () => { 
    form.reset(); 
    dialog.showModal(); 
}); 

// Evento que cierra el dialogo sin añadir nada
cancelButton.addEventListener("click", () => { 
    dialog.close(); 
});

// Evento que añade la tarea y cierra el dialogo
form.addEventListener("submit", (event) => { 
    event.preventDefault(); 
    const text = input.value.trim(); 
    if (text === "") return; 
    insertTask(text); 
    dialog.close(); 
});

// Evento delegado en la lista para eliminar y seleccionar tareas
list.addEventListener("click", (event) => { 
    const button = event.target.closest("button[data-action]"); 
    if (!button) return; 

    const task = button.closest("li"); 
    if (button.dataset.action === "remove") task.remove(); 
    if (button.dataset.action === "mark") task.classList.toggle("marked"); 
});

// FUNCIONES

// Funcion que crea un boton de accion para una tarea
function createButton(action, label, text) { 
    const button = document.createElement("button"); 
    button.type = "button"; 
    button.dataset.action = action; 
    button.textContent = label; 
    button.setAttribute("aria-label", label + " tarea: " + text); 
    return button; 
}

// Funcion que inserta una tarea como .li. en la lista ul
function insertTask(text) { 
    const task = document.createElement("li"); 
    task.append(text + " ", createButton("remove", "Eliminar", text), " ", createButton("mark", "Seleccionar", text)); 
    list.append(task); 
}
