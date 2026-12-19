// 1. Usa novalidate y sustituye el manejador de submit. Comprueba el formulario con reportValidity() antes de mostrar el titular y las entradas reservadas.
// 2. Confirma 2 entradas para Ana. Cambia la cantidad a 7 y pulsa Intro. El resumen debe conservar la reserva anterior.
// 3. Muestra el error junto a la cantidad. Corrígela a 4 y confirma de nuevo con el botón.

const DOMform = document.querySelector("form");
const DOMnombre = document.querySelector("#nombre");
const DOMemail = document.querySelector("#email");
const DOMemailCopia = document.querySelector("#emailCopia");
const DOMquantity = document.querySelector("#quantity");
const DOMerrorQuantity = document.querySelector("#errorQuantity");
const DOMresumen = document.querySelector("#resumen");

function validarNombre() {
    const texto = DOMnombre.value;
    const soloEspacios = texto !== "" && texto.trim() === "";
    DOMnombre.setCustomValidity(soloEspacios ? "Escribe tu nombre." : "");
}

function compararEmails() {
    const igual = DOMemail.value === DOMemailCopia.value;
    DOMemailCopia.setCustomValidity(igual ? "" : "Los correos no coinciden.");
}

function mostrarErrorCantidad() {
    const valida = DOMquantity.validity.valid;
    DOMerrorQuantity.textContent = valida ? "" : "Introduce entre 1 y 6 entradas enteras.";
}

DOMnombre.addEventListener("input", validarNombre);
DOMemail.addEventListener("input", compararEmails);
DOMemailCopia.addEventListener("input", compararEmails);
DOMquantity.addEventListener("input", mostrarErrorCantidad);

DOMform.addEventListener("submit", (evento) => {
    // Siempre cancelamos el envío para mantener la página visible
    evento.preventDefault();
    mostrarErrorCantidad();

    // Si algo falla, no tocamos el resumen: se conserva la última reserva válida
    if (!DOMform.reportValidity()) return;

    DOMresumen.textContent = `Reserva confirmada: ${DOMnombre.value.trim()}, ${DOMquantity.value} entradas.`;
});
