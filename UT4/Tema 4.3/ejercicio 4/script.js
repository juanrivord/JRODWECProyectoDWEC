const panel = document.querySelector("#panel"); 
const label = document.querySelector("#label"); 
const button = panel.querySelector("button");
const dialog = document.getElementById("task-dialog"); 
const openButton = document.getElementById("open-task"); 
const cancelButton = document.getElementById("cancel-task"); 

panel.addEventListener("click", () => { 
    console.log("1. Captura"); }, { capture: true }); 
    
label.addEventListener("click", () => { 
    console.log("2. Destino"); 
}); 

panel.addEventListener("click", () => { 
    console.log("3. Burbujeo"); 
});

button.addEventListener("click", (event) => { 
    event.stopPropagation(); 
});

panel.addEventListener("click", (event) => { 
    console.log(event.target.tagName);    // SPAN
    console.log(event.currentTarget.id);    // panel 
});


openButton.addEventListener("click", () => { 
    dialog.showModal(); 
}); 

cancelButton.addEventListener("click", () => { 
    dialog.close(); 
});



// Al pulsar el texto, el clic llega al botón. 
// El panel ya lo vio en captura. Falta su log de burbujeo.