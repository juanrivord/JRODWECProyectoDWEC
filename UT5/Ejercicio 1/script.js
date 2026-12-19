// Una sala admite de 1 a 6 entradas por reserva. El correo y la cantidad son obligatorios.
// 1. Define las restricciones de los dos campos en HTML.La cantidad debe ser entera.
// 2. Con un correo válido, prueba 0, 1, 2,5, 6 y 7 entradas. ¿Qué cantidades acepta el navegador ?
// 3. Mantén 2 entradas y compara un correo vacío con «ana».

const DOMemail = document.querySelector("#email");
const DOMquantity = document.querySelector("#quantity");

function mostrarEstado() {
    const estadoEmail = DOMemail.validity;
    const estadoQuantity = DOMquantity.validity;

    console.log("Email válido:", estadoEmail.valid);
    console.log("valueMissing:", estadoEmail.valueMissing);
    console.log("typeMismatch:", estadoEmail.typeMismatch);
    console.log("Mensaje:", DOMemail.validationMessage);

    console.log("-----------------");

    console.log("Cantidad válida:", estadoQuantity.valid);
    console.log("valueMissing:", estadoQuantity.valueMissing);
    console.log("rangeUnderflow:", estadoQuantity.rangeUnderflow);
    console.log("rangeOverflow:", estadoQuantity.rangeOverflow);
    console.log("stepMismatch:", estadoQuantity.stepMismatch);
    console.log("Mensaje:", DOMquantity.validationMessage);
}

DOMemail.addEventListener("input", mostrarEstado);
DOMquantity.addEventListener("input", mostrarEstado);

