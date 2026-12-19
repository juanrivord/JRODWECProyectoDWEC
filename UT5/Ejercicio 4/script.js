// El cine acepta cupones con dos letras de la A a la Z en mayúsculas, un guion y cuatro cifras. También permite reservar sin cupón.
// 1. Escribe una expresión regular y comprueba el valor completo con test().
// 2. Prueba AB-0042, ab-0042, XAB-0042 y AB-42. ¿Qué ocurre si borras un cupón incorrecto?
// 3. Expresa la misma regla con pattern en HTML.

const DOMform = document.querySelector("form");
const DOMnombre = document.querySelector("#nombre");
const DOMcupon = document.querySelector("#cupon");

const patronCupon = /^[A-Z]{2}-[0-9]{4}$/;

function validarNombre() {
    const texto = DOMnombre.value;
    const soloEspacios = texto !== "" && texto.trim() === "";
    DOMnombre.setCustomValidity(soloEspacios ? "Escribe tu nombre." : "");
}

function validarCupon() {
    const texto = DOMcupon.value;
    const valido = texto === "" || patronCupon.test(texto);
    DOMcupon.setCustomValidity(valido ? "" : "El cupón debe tener el formato AB-0042.");
}

DOMnombre.addEventListener("input", validarNombre);
DOMcupon.addEventListener("input", validarCupon);

DOMform.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log("Reserva enviada");
});


console.log(patronCupon.test("AB-0042"));  // true
console.log(patronCupon.test("ab-0042"));  // false (minúsculas)
console.log(patronCupon.test("XAB-0042")); // false (^ exige que empiece por las dos letras)
console.log(patronCupon.test("AB-42"));    // false (solo dos cifras)

