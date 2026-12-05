"use strict";

/*
 * =====================================================================
 *  INVENTARIO DE MINECRAFT · ENTREGA 2 (DOM)
 * =====================================================================
 */

// =====================================================================
// 1. CLASE ITEM
// =====================================================================
const DOM_PANEL = document.querySelector("main.panel");
const INVENTORY_FASTBAR = DOM_PANEL.querySelector("#barraRapida");
const INVENTORY_MAIN = DOM_PANEL.querySelector("#inventarioPrincipal");
const addDialog = document.querySelector("#dialogoAnadir");
const formAdd = document.querySelector("#formAnadir");
const removeDialog = document.querySelector("#dialogoEliminar");
const formRemove = document.querySelector("#formEliminar");
const message = document.querySelector("#mensaje");
const btnAddToInventory = document.querySelector("#btnAnadir");
const btnRemoveFromInventory = document.querySelector("#btnEliminar");

class Item {
    constructor(name, description, maxStack, quantity) {
        this.name = name;
        this.description = description;
        this.maxStack = maxStack;
        this.quantity = quantity; // pasa por el setter
    }

    // La cantidad nunca baja de 0 ni supera el maxStack
    set quantity(value) {
        this._quantity = Math.min(Math.max(value, 0), this.maxStack);
    }

    get quantity() {
        return this._quantity;
    }

    // Unidades que todavía caben en este stack
    get freeSpace() {
        return this.maxStack - this.quantity;
    }

    // Texto corto para la casilla: "7/64"
    get quantityText() {
        return this.quantity + "/" + this.maxStack;
    }

    // JSON.stringify() llama a este método automáticamente.
    // Así en el archivo se guarda "quantity" y no "_quantity".
    toJSON() {
        return {
            name: this.name,
            description: this.description,
            quantity: this.quantity,
            maxStack: this.maxStack
        };
    }

    // Crea un Item a partir de un objeto leído del JSON (o null si está vacío)
    static fromJSON(data) {
        if (data === null || data === undefined) return null;
        return new Item(data.name, data.description, data.maxStack, data.quantity);
    }

    clone() {
        return new Item(this.name, this.description, this.maxStack, this.quantity);
    }
}

// =====================================================================
// 2. SERVIDOR (fetch a server.js)
// =====================================================================

const ROWS = 4;
const COLS = 9;
const API_URL = "/inventario";

// Matriz 4x9 de Item | null. Siempre refleja lo que hay guardado en el servidor.
let inventory = createEmptyInventory();

function createEmptyInventory() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

// Convierte el JSON recibido (objetos planos) en una matriz de Item | null
function parseInventory(data) {
    if (!Array.isArray(data) || data.length !== ROWS || data.some(row => !Array.isArray(row) || row.length !== COLS)) {
        throw new Error("inventario.json no tiene el formato de 4 filas x 9 columnas");
    }
    return data.map(row => row.map(slot => Item.fromJSON(slot)));
}

// Copia para hacer cambios sin tocar el inventario real hasta que el servidor confirme el guardado.
function cloneInventory(source = inventory) {
    return source.map(row => row.map(slot => (slot ? slot.clone() : null)));
}

/**
 * Carga el inventario desde el servidor.
 * Lanza un Error si el servidor no responde o el JSON no es válido.
 */
async function loadInventory() {
    const response = await fetch(API_URL, { cache: "no-store" });
    if (!response.ok) {
        throw new Error("No se pudo cargar el inventario (" + response.status + ")");
    }
    inventory = parseInventory(await response.json());
    return inventory;
}

/**
 * Envía la matriz completa al servidor para que la guarde en inventario.json.
 * Solo si el servidor confirma, se actualiza la variable "inventory".
 * Lanza un Error si falla (y "inventory" se queda como estaba).
 */
async function saveInventory(newInventory) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newInventory) // usa Item.toJSON()
    });
    if (!response.ok) {
        throw new Error(await response.text() || "No se pudo guardar el inventario");
    }
    inventory = parseInventory(await response.json());
    return inventory;
}

// =====================================================================
// 3. LÓGICA DEL INVENTARIO
// =====================================================================

// Recorre todas las casillas. Si el callback devuelve false, se para.
function forEachSlot(callback, source = inventory) {
    for (let i = 0; i < source.length; i++) {
        for (let j = 0; j < source[i].length; j++) {
            if (callback(source[i][j], i, j) === false) return;
        }
    }
}

function sameName(a, b) {
    return a.trim().toLowerCase() === b.trim().toLowerCase();
}

/**
 * Busca un objeto por nombre (sin distinguir mayúsculas).
 * Devuelve el primer Item que coincida o null.
 */
function findItemInInventory(name, source = inventory) {
    let found = null;
    forEachSlot(slot => {
        if (slot && sameName(slot.name, name)) {
            found = slot;
            return false;
        }
    }, source);
    return found;
}

// Devuelve el Item de una casilla o null
function getSlot(row, col) {
    return inventory[row]?.[col] ?? null;
}

// Cuenta las casillas vacías
function countFreeSlots(source = inventory) {
    let free = 0;
    forEachSlot(slot => {
        if (slot === null) free++;
    }, source);
    return free;
}

/**
 * Valida un número que viene de un <input>: entero y >= min.
 * Devuelve el número o null si no es válido.
 */
function parsePositiveInt(value, min = 1) {
    const text = String(value).trim();
    if (!/^\d+$/.test(text)) return null;
    const number = Number(text);
    return number >= min ? number : null;
}

/**
 * Reparte "quantity" unidades en una COPIA del inventario (no guarda nada).
 */
function distributeItem(source, name, description, maxStack, quantity) {
    const result = cloneInventory(source);
    let remaining = quantity;

    // Fase 1: stacks existentes con espacio
    forEachSlot(slot => {
        if (remaining === 0) return false;
        if (slot && sameName(slot.name, name) && slot.freeSpace > 0) {
            const toAdd = Math.min(slot.freeSpace, remaining);
            slot.quantity += toAdd;
            remaining -= toAdd;
        }
    }, result);

    // Fase 2: huecos libres
    forEachSlot((slot, i, j) => {
        if (remaining === 0) return false;
        if (slot === null) {
            const toAdd = Math.min(maxStack, remaining);
            result[i][j] = new Item(name, description, maxStack, toAdd);
            remaining -= toAdd;
        }
    }, result);

    return { result, added: quantity - remaining, left: remaining };
}

/**
 * AÑADIR AL INVENTARIO (reparte + guarda en el servidor).
 *
 * - Si el objeto ya existe, se ignoran description y maxStack y se usan
 *   los del objeto existente (puedes pasarlos como null).
 * - Si no cabe nada, no se guarda y devuelve added = 0.
 */
async function addItem(name, description, maxStack, quantity) {
    name = name.trim();
    if (name === "") throw new Error("El nombre no puede estar vacío");
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error("La cantidad debe ser un entero mayor que 0");

    const existing = findItemInInventory(name);
    if (existing) {
        name = existing.name;
        description = existing.description;
        maxStack = existing.maxStack;
    } else if (!Number.isInteger(maxStack) || maxStack < 1) {
        throw new Error("El máximo por stack debe ser un entero mayor que 0");
    }

    const { result, added, left } = distributeItem(inventory, name, (description ?? "").trim(), maxStack, quantity);

    if (added > 0) {
        await saveInventory(result);
    }
    return { name, added, left };
}

/**
 * ELIMINAR UNIDADES de una casilla (ampliación opcional) + guarda.
 * Si la cantidad llega a 0, la casilla pasa a null.
 */
async function removeUnits(row, col, amount) {
    const slot = getSlot(row, col);
    if (!slot) throw new Error("La casilla seleccionada está vacía");
    if (!Number.isInteger(amount) || amount < 1 || amount > slot.quantity) {
        throw new Error("La cantidad debe estar entre 1 y " + slot.quantity);
    }

    const result = cloneInventory();
    const target = result[row][col];
    target.quantity -= amount;
    if (target.quantity === 0) result[row][col] = null;

    await saveInventory(result);
    return { name: slot.name, removed: amount, remaining: slot.quantity - amount };
}

// =====================================================================
// 4. DOM FUNCTIONS
// =====================================================================


let step = 1;              // 1 = pedir nombre, 2 = pedir el resto
let existingItem = null;   // Item si ya existe, null si es nuevo
let selected = null;       // { row, col } de la casilla seleccionada, o null

async function init() {
    try {
        await loadInventory();
        renderInventory();
    } catch (error) {
        console.error(error);
        showMessage(error.message, "error");
    }
}

// Escribe un texto en #mensaje. type: "exito", "error" o nada (normal)
function showMessage(text, type) {
    message.textContent = text;
    message.classList.remove("exito", "error");
    if (type) message.classList.add(type);
}

// Crea UNA casilla. item puede ser un Item o null (casilla vacía)
function createItemDOM(item, row, col) {
    const casilla = document.createElement("div");
    casilla.classList.add("casilla");

    // Guardamos la posición para saber luego qué casilla han pulsado
    casilla.dataset.row = row;
    casilla.dataset.col = col;

    // Si está vacía, la devolvemos tal cual
    if (item === null) return casilla;

    casilla.classList.add("ocupada");

    // Si es la casilla seleccionada, la resaltamos
    if (selected && selected.row === row && selected.col === col) {
        casilla.classList.add("seleccionada");
    }

    const nombre = document.createElement("span");
    nombre.classList.add("casilla-nombre");
    nombre.textContent = item.name;

    const cantidad = document.createElement("span");
    cantidad.classList.add("casilla-cantidad");
    cantidad.textContent = item.quantityText;

    casilla.append(nombre, cantidad);
    return casilla;
}

// Pinta las 36 casillas a partir de "inventory"
function renderInventory() {
    // Si la casilla seleccionada se ha quedado vacía, se quita la selección
    if (selected && getSlot(selected.row, selected.col) === null) {
        selected = null;
    }
    btnRemoveFromInventory.disabled = selected === null;

    // Vacio el inventario antes de cargarlo
    INVENTORY_FASTBAR.innerHTML="";
    INVENTORY_MAIN.innerHTML="";

    // Bucles para recorrer el inventario e ir cargandolo
    for (let i = 0; i < inventory.length; i++) {
        for (let j = 0; j < inventory[i].length; j++) {
            let newItem = createItemDOM(inventory[i][j], i , j);

            i === 0 ? INVENTORY_FASTBAR.append(newItem) : INVENTORY_MAIN.append(newItem);
        }
        
    }
}

// Botón de la cabecera: preparar el paso 1 y abrir
function addToInventory() {
    formAdd.reset();
    step = 1;
    existingItem = null;

    document.querySelector("#pasoNombre").hidden = false;
    document.querySelector("#pasoNuevo").hidden = true;
    document.querySelector("#pasoCantidad").hidden = true;
    document.querySelector("#anadirSubtitulo").hidden = true;
    document.querySelector("#anadirError").hidden = true;
    document.querySelector("#btnContinuar").textContent = "Continuar";

    addDialog.showModal();
}

// Mostrar un error dentro del dialog
function showAddError(text) {
    const error = document.querySelector("#anadirError");
    error.textContent = text;
    error.hidden = false;
}


//  SELECCIONAR UNA CASILLA 
function selectSlot(event) {
    const casilla = event.target.closest(".casilla");
    if (!casilla) return;

    // Casilla vacía: se quita la selección
    if (!casilla.classList.contains("ocupada")) {
        selected = null;
        renderInventory();
        showMessage("Selecciona una casilla ocupada para eliminar unidades.");
        return;
    }

    // dataset siempre devuelve strings -> Number()
    selected = { row: Number(casilla.dataset.row), col: Number(casilla.dataset.col) };
    renderInventory();

    const item = getSlot(selected.row, selected.col);
    showMessage("Seleccionado: " + item.name + " " + item.quantityText);
}

// ELIMINAR UNIDADES 
function removeFromInventory() {
    if (selected === null) return;
    const item = getSlot(selected.row, selected.col);

    formRemove.reset();
    document.querySelector("#eliminarSubtitulo").textContent =
        item.name + " · Unidades disponibles: " + item.quantity;
    document.querySelector("#eliminarError").hidden = true;

    removeDialog.showModal();
}

function showRemoveError(text) {
    const error = document.querySelector("#eliminarError");
    error.textContent = text;
    error.hidden = false;
}

// =====================================================================
// 5. LISTENERS
// =====================================================================

document.addEventListener("DOMContentLoaded", init);

btnAddToInventory.addEventListener("click", () =>{
    addToInventory();
});

btnRemoveFromInventory.addEventListener("click", () =>{
    removeFromInventory();
});

INVENTORY_FASTBAR.addEventListener("click", selectSlot);
INVENTORY_MAIN.addEventListener("click", selectSlot);

document.querySelector("#btnCancelarAnadir").addEventListener("click", () => addDialog.close());
document.querySelector("#btnCancelarEliminar").addEventListener("click", () => removeDialog.close());

// Continuar y Añadir son el mismo botón submit
formAdd.addEventListener("submit", async (event) => {
    event.preventDefault(); // que no recargue la página

    const name = document.querySelector("#inputNombre").value.trim();

    // ---------- PASO 1: buscar el nombre ----------
    if (step === 1) {
        if (name === "") return showAddError("Escribe un nombre");

        existingItem = findItemInInventory(name);

        document.querySelector("#pasoNombre").hidden = true;
        document.querySelector("#pasoCantidad").hidden = false;
        document.querySelector("#pasoNuevo").hidden = existingItem !== null; // solo si es nuevo

        const subtitle = document.querySelector("#anadirSubtitulo");
        subtitle.textContent = existingItem ? existingItem.name : name;
        subtitle.hidden = false;

        document.querySelector("#anadirError").hidden = true;
        document.querySelector("#btnContinuar").textContent = "Añadir";
        step = 2;
        return;
    }

    //validar y añadir
    const quantity = parsePositiveInt(document.querySelector("#inputCantidad").value);
    if (quantity === null) return showAddError("La cantidad debe ser un entero mayor que 0");

    let description = null;
    let maxStack = null;
    if (existingItem === null) {
        description = document.querySelector("#inputDescripcion").value;
        maxStack = parsePositiveInt(document.querySelector("#inputMaxStack").value);
        if (maxStack === null) return showAddError("El máximo por stack debe ser un entero mayor que 0");
    }

    try {
        const result = await addItem(name, description, maxStack, quantity);
        addDialog.close();
        renderInventory();

        if (result.added === 0) {
            showMessage("Inventario lleno: no se ha podido añadir " + result.name + ".", "error");
        } else if (result.left > 0) {
            showMessage("Se han añadido " + result.added + " de " + result.name + ". " +
                result.left + " unidades no caben y se han quedado fuera.", "error");
        } else {
            showMessage("Se han añadido " + result.added + " de " + result.name + ".", "exito");
        }
    } catch (error) {
        showAddError(error.message);
    }
});

formRemove.addEventListener("submit", async (event) => {
    event.preventDefault();

    const item = getSlot(selected.row, selected.col);
    const amount = parsePositiveInt(document.querySelector("#inputEliminar").value);

    if (amount === null || amount > item.quantity) {
        return showRemoveError("Introduce un número entero entre 1 y " + item.quantity);
    }

    try {
        const result = await removeUnits(selected.row, selected.col, amount);
        removeDialog.close();
        renderInventory(); // si se ha quedado vacía, aquí se quita la selección

        if (result.remaining === 0) {
            showMessage("Se han eliminado todas las unidades de " + result.name + ".", "exito");
        } else {
            showMessage("Se han eliminado " + result.removed + " de " + result.name +
                ". Quedan " + result.remaining + ".", "exito");
        }
    } catch (error) {
        showRemoveError(error.message);
    }
});