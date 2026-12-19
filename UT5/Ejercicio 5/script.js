// 1. Añade un segundo campo de correo obligatorio para confirmar la dirección. Si los dos valores difieren, muestra el error en la confirmación.
// 2. Escribe la misma dirección en ambos campos. Después modifica únicamente el primero.
// 3. Corrige el error cambiando el segundo campo. Repite la prueba corrigiendo solo el primero. ¿Qué eventos necesita la función?

const DOMform = document.querySelector("form");
const DOMnombre = document.querySelector("#nombre");
const DOMemail = document.querySelector("#email");
const DOMemailCopia = document.querySelector("#emailCopia");

function validarNombre() {
    const texto = DOMnombre.value;
    const soloEspacios = texto !== "" && texto.trim() === "";
    DOMnombre.setCustomValidity(soloEspacios ? "Escribe tu nombre." : "");
}

function compararEmails() {
    const igual = DOMemail.value === DOMemailCopia.value;
    DOMemailCopia.setCustomValidity(igual ? "" : "Los correos no coinciden.");
}

DOMnombre.addEventListener("input", validarNombre);
DOMemail.addEventListener("input", compararEmails);
DOMemailCopia.addEventListener("input", compararEmails);

DOMform.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log("Reserva enviada");
});

