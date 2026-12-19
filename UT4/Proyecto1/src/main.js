const BUTTON = document.querySelector("#add");
const QUANTITY = document.querySelector("#quantity");
const STATUS_PROMPT = document.querySelector("#status");

// Pide el inventario al servidor (GET) o añade una piedra (POST) y muestra el total
async function updateQuantity(myMethod){
    const RESPONSE = await fetch("/inventario", { method: myMethod });
    if (!RESPONSE.ok) throw new Error("No se pudo actualizar el inventario");
    const INVENTORY = await RESPONSE.json();
    QUANTITY.textContent = INVENTORY.piedras;
}

// El boton se bloquea hasta que el servidor responde
async function request(myMethod){
    BUTTON.disabled = true;
    STATUS_PROMPT.textContent = "";

    try {
        await updateQuantity(myMethod);
    } catch (error) {
        STATUS_PROMPT.textContent = error.message;
    } finally {
        BUTTON.disabled = false;
    }
}

BUTTON.addEventListener("click", () => request("POST"));

request("GET");
