// Una sala admite de 1 a 6 entradas por reserva. El correo y la cantidad son obligatorios.
// 1. Define las restricciones de los dos campos en HTML.La cantidad debe ser entera. 
// 2. Con un correo válido, prueba 0, 1, 2, 5, 6 y 7 entradas. ¿Qué cantidades acepta el navegador ? 
// 3. Mantén 2 entradas y compara un correo vacío con «ana».

const DOMemail = document.querySelector("#email");
const DOMquantity = document.querySelector("#quantity");

const estadoEmail = DOMemail.validity;
const estadoQuantity = DOMquantity.validity;

console.log(estadoEmail.valueMissing);
console.log(estadoEmail.typeMismatch);
console.log(estadoEmail.rangeOverflow);
console.log(estadoEmail.validationMessage);

console.log("-----------------")

console.log(estadoQuantity.valueMissing);
console.log(estadoQuantity.typeMismatch);
console.log(estadoQuantity.rangeOverflow);
console.log(estadoQuantity.validationMessage);
