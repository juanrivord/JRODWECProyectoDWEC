// EJERCICIO 1 · JORNADAS AUDIOVISUALES

// 1.1 · 0,75 pt
// Recorre las sesiones de #programa. Escribe en .estado «Cancelada» si el article tiene
// la clase cancelada, aunque marque cero plazas. En las demás, lee .plazas. Con cero,
// añade la clase completa y escribe «Completa». Con plazas, añade disponible y escribe
// «Disponible». Conserva el resto de la ficha.
const ROOMS = document.querySelectorAll("#programa .sala");
const SESSIONS = document.querySelectorAll("#programa .sesion");
function clasificarSesiones() {
    for (let i = 0; i < SESSIONS.length; i++) {
        const SPOTS = Number(SESSIONS[i].querySelector(".plazas").textContent);
        const STATUS = SESSIONS[i].querySelector(".estado");

        if (SESSIONS[i].classList.contains("cancelada")) {
            STATUS.textContent = "Cancelada";
        } else if (SPOTS === 0) {
            SESSIONS[i].classList.add("completa");
            STATUS.textContent = "Completa";
        } else {
            SESSIONS[i].classList.add("disponible");
            STATUS.textContent = "Disponible";
        }
    }
}

// 1.2 · 0,5 pt
// Antes de mover fichas, escribe en #total el número de sesiones, en #libres el de
// disponibles, en #llenas el de completas y en #bajas el de canceladas. Cuenta sesiones
// por su clase, no sumes las plazas.
function actualizarResumen() {
    const PROGRAM = document.querySelector("#programa");

    document.querySelector("#total").textContent = PROGRAM.querySelectorAll(".sesion").length;
    document.querySelector("#libres").textContent = PROGRAM.querySelectorAll(".sesion.disponible").length;
    document.querySelector("#llenas").textContent = PROGRAM.querySelectorAll(".sesion.completa").length;
    document.querySelector("#bajas").textContent = PROGRAM.querySelectorAll(".sesion.cancelada").length;
}

// 1.3 · 0,75 pt
// Localiza las sesiones canceladas de #programa. Desde cada una, busca su sala y lee el
// h2. Crea un span de clase origen con el nombre de la sala, añádelo a la ficha y mueve
// el article original al final de #cancelaciones. Respeta el orden de aparición y evita
// duplicados.
function moverCanceladas() {
    const DIV_CANCEL = document.querySelector("#cancelaciones");
    // Solo las que siguen en #programa: al repetir la llamada no se duplica nada.
    const CANCELED_SESSIONS = document.querySelectorAll("#programa .sesion.cancelada");

    for (let i = 0; i < CANCELED_SESSIONS.length; i++) {
        const TITLE = CANCELED_SESSIONS[i].closest(".sala").querySelector("h2");
        const NEWSPAN = document.createElement("span");
        NEWSPAN.classList.add("origen");
        NEWSPAN.textContent = TITLE.textContent;
        CANCELED_SESSIONS[i].append(NEWSPAN);

        // append mueve el article original, no lo copia.
        DIV_CANCEL.append(CANCELED_SESSIONS[i]);
    }
}

// 1.4 · 1 pt
// En cada sala, busca la primera sesión disponible y añade a su article la clase
// destacada. Escribe en .proxima su hora y título, por ejemplo «09:00 · Luz natural». Si
// no hay disponibles, escribe «Sin plazas» y añade a la sala la clase cerrada. Si la
// destacada tiene un hermano anterior, añade a ese hermano la clase previa.
function destacarPorSala() {
    for (let i = 0; i < ROOMS.length; i++) {
        const NEXT = ROOMS[i].querySelector(".proxima");
        const AVAILABLE = ROOMS[i].querySelector(".sesion.disponible");

        if (AVAILABLE === null) {
            NEXT.textContent = "Sin plazas";
            ROOMS[i].classList.add("cerrada");
        } else {
            const TIME = AVAILABLE.querySelector("time");
            const TITLE = AVAILABLE.querySelector("h3");
            NEXT.textContent = TIME.textContent + " · " + TITLE.textContent;
            AVAILABLE.classList.add("destacada");

            const PREVIOUS = AVAILABLE.previousElementSibling;
            if (PREVIOUS !== null) {
                PREVIOUS.classList.add("previa");
            }
        }
    }
}

// 1.5 · 1 pt
// Vacía #guia. Por cada sesión disponible crea un li con el formato «Sala Hufflepuff · 09:00 · Luz
// natural (4 plazas)». Obtén la sala desde la ficha y conserva el orden del programa. Si
// no queda ninguna disponible, crea un único li con «Sin sesiones disponibles».
function crearGuia() {
    const GUIDE = document.querySelector("#guia");
    const AVAILABLE = document.querySelectorAll("#programa .sesion.disponible");
    GUIDE.replaceChildren();

    if (AVAILABLE.length === 0) {
        const NEWLI = document.createElement("li");
        NEWLI.textContent = "Sin sesiones disponibles";
        GUIDE.append(NEWLI);
        return;
    }

    for (let i = 0; i < AVAILABLE.length; i++) {
        const ROOM_NAME = AVAILABLE[i].closest(".sala").querySelector("h2").textContent;
        const TIME = AVAILABLE[i].querySelector("time").textContent;
        const TITLE = AVAILABLE[i].querySelector("h3").textContent;
        const SPOTS = AVAILABLE[i].querySelector(".plazas").textContent;

        const NEWLI = document.createElement("li");
        NEWLI.textContent = ROOM_NAME + " · " + TIME + " · " + TITLE + " (" + SPOTS + " plazas)";
        GUIDE.append(NEWLI);
    }
}

// Ejecución inicial. Mantén este orden.
clasificarSesiones();
actualizarResumen();
moverCanceladas();
destacarPorSala();
crearGuia();
