// 1. El nombre es obligatorio. Una reserva con tres espacios como nombre debe quedar bloqueada.
// 2. Escribe una función que use trim() y setCustomValidity(). El aviso debe desaparecer en cuanto el nombre sea válido.
// 3. Prueba el campo vacío, tres espacios y «  Ana María  ». Comprueba que se conserva el espacio entre las dos palabras.

const DOMform = document.querySelector("form");
const DOMnombre = document.querySelector("#nombre");

function validarNombre() {
    const texto = DOMnombre.value;
    const soloEspacios = texto !== "" && texto.trim() === "";
    const aviso = soloEspacios ? "Escribe tu nombre." : "";
    DOMnombre.setCustomValidity(aviso);
}

DOMnombre.addEventListener("input", validarNombre);

DOMform.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log(`Nombre enviado: "${DOMnombre.value.trim()}"`);
});

