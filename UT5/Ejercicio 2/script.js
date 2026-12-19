// 1. Escucha el evento invalid en la cantidad de entradas. Muestra en la consola qué propiedad de validity explica el fallo.
// 2. Cuenta cuántas veces recibe el formulario el evento submit. Cancela el envío para mantener la página visible.
// 3. Con los demás campos válidos, intenta reservar 7 entradas y después 3. ¿Cuándo aumenta el contador?

const DOMform = document.querySelector("form");
const DOMquantity = document.querySelector("#quantity");
const DOMcontador = document.querySelector("#contador");

let contador = 0;

DOMquantity.addEventListener("invalid", () => {
    const estado = DOMquantity.validity;
    if (estado.valueMissing) console.log("valueMissing: falta la cantidad");
    if (estado.rangeUnderflow) console.log("rangeUnderflow: por debajo del mínimo");
    if (estado.rangeOverflow) console.log("rangeOverflow: supera el máximo");
    if (estado.stepMismatch) console.log("stepMismatch: no es un número entero");
});

DOMform.addEventListener("submit", (evento) => {
    evento.preventDefault();
    contador++;
    DOMcontador.textContent = contador;
    console.log("Submit recibido:", contador);
});
