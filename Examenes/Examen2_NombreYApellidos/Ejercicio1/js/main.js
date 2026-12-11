// EJERCICIO 1 · JORNADAS AUDIOVISUALES

// 1.1 · 0,75 pt
// Recorre las sesiones de #programa. Escribe en .estado «Cancelada» si el article tiene
// la clase cancelada, aunque marque cero plazas. En las demás, lee .plazas. Con cero,
// añade la clase completa y escribe «Completa». Con plazas, añade disponible y escribe
// «Disponible». Conserva el resto de la ficha.
const ROOM = document.querySelectorAll(".sala");
const SESSIONS = document.querySelectorAll(".sesion");
const CANCELED_SESSIONS = document.querySelectorAll(".sesion.cancelada");
function clasificarSesiones() {

    for (let i = 0; i < SESSIONS.length; i++) {
        const SPOTS = SESSIONS[i].querySelector(".plazas");
        const STATUS = SESSIONS[i].querySelector(".estado");

        if(SPOTS.textContent === "0"){
            SESSIONS[i].classList.add("completa");
            STATUS.textContent = "Completa";
        } else{
            SESSIONS[i].classList.add("disponible");
            STATUS.textContent = "Disponible";
        }
        
    }

    for (let i = 0; i < CANCELED_SESSIONS.length; i++) {
        const STATUS = CANCELED_SESSIONS[i].querySelector(".estado");
        STATUS.textContent = "Cancelada";
    }

}

// 1.2 · 0,5 pt
// Antes de mover fichas, escribe en #total el número de sesiones, en #libres el de
// disponibles, en #llenas el de completas y en #bajas el de canceladas. Cuenta sesiones
// por su clase, no sumes las plazas.
function actualizarResumen() {
    const TOTAL_TEXT = document.querySelector("#total");
    const FREE_TEXT = document.querySelector("#libres");
    const FULL_TEXT = document.querySelector("#llenas");
    const DOWN_TEXT = document.querySelector("#bajas");

    TOTAL_TEXT.textContent = SESSIONS.length;
    let freeCounter = 0;
    let fullCounter = 0;
    for (let i = 0; i < SESSIONS.length; i++) {
        const SPOTS = SESSIONS[i].querySelector(".plazas");
        if(SPOTS.textContent != "0"){
            freeCounter++;
        }else{
            fullCounter++;
        }
    }

    FREE_TEXT.textContent = freeCounter;
    FULL_TEXT.textContent = fullCounter;
    DOWN_TEXT.textContent = CANCELED_SESSIONS.length;

}

// 1.3 · 0,75 pt
// Localiza las sesiones canceladas de #programa. Desde cada una, busca su sala y lee el
// h2. Crea un span de clase origen con el nombre de la sala, añádelo a la ficha y mueve
// el article original al final de #cancelaciones. Respeta el orden de aparición y evita
// duplicados.
function moverCanceladas() {
    const DIV_CANCEL = document.querySelector("#cancelaciones");

    for (let i = 0; i < CANCELED_SESSIONS.length; i++) {
        const TITLE = CANCELED_SESSIONS[i].parentElement.parentElement.querySelector("h2");
        const NEWSPAN = document.createElement("span");
        NEWSPAN.classList.add("origen");
        NEWSPAN.textContent = TITLE.textContent;
        CANCELED_SESSIONS[i].append(NEWSPAN);

        DIV_CANCEL.append(CANCELED_SESSIONS[i]);
    }

}

// 1.4 · 1 pt
// En cada sala, busca la primera sesión disponible y añade a su article la clase
// destacada. Escribe en .proxima su hora y título, por ejemplo «09:00 · Luz natural». Si
// no hay disponibles, escribe «Sin plazas» y añade a la sala la clase cerrada. Si la
// destacada tiene un hermano anterior, añade a ese hermano la clase previa.
function destacarPorSala() {

    for (let i = 0; i < ROOM.length; i++) {
        const SES = ROOM[i].querySelectorAll(".sesion");

        for (let j = 0; j < SES.length; j++) {

            const PREVIOUS = SES[j].previousElementSibling;

            if(PREVIOUS != null){
                PREVIOUS.classList.add("previa");
            }

            if (SES[j].querySelector(".estado").textContent === 'Disponible') {
                const AVAILABLE = SES[j];
                const TIME = AVAILABLE.querySelector("time");
                const TITLE = AVAILABLE.querySelector("h3");
                const NEXT = ROOM[j].querySelector(".proxima");
                NEXT.textContent = TIME.textContent + " · " + TITLE.textContent;
                AVAILABLE.classList.add("destacada");
                break;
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
    GUIDE.innerHTML="";
    let NEWUL = document.createElement("ul");
    GUIDE.append(NEWUL);
    

    if (SESSIONS.length < 1){
        const NEWLI = document.createElement("li");
        NEWLI.textContent = "Sin sesiones disponibles";
        NEWUL.append(NEWLI);
    } else{

        for (let i = 0; i < ROOM.length; i++) {
        
        console.log("Sala " + i);
        let titleRoom = ROOM[i].querySelector("h2").textContent;
        
        const SES = ROOM[i].querySelectorAll(".sesion");

            for (let j = 0; j < SES.length; j++) {
                let NEWLI = document.createElement("li");
                console.log("Sesion " + j);
                let timeSes = SES[j].querySelector("time").textContent;
                let titleSes = SES[j].querySelector("h3").textContent;
                let spotsSes = SES[j].querySelector(".plazas").textContent;
                NEWLI.textContent = titleRoom + " · " + timeSes + " · " + titleSes + " · " + spotsSes + " plazas.";
                NEWUL.append(NEWLI);
            }
        
    }
        

    }
}

// Ejecución inicial. Mantén este orden.
clasificarSesiones();
actualizarResumen();
moverCanceladas();
destacarPorSala();
crearGuia();
