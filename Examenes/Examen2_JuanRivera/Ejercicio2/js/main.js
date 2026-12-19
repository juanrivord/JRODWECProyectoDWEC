// EJERCICIO 2 · PRÉSTAMO DE MATERIAL

// 2.1 · 1,5 pt
// Crea y devuelve un article de clase ficha con el código como id. Añade, en este orden,
// una imagen con foto como src y nombre como alt, un h3 con el nombre, un span de clase
// codigo con el código y un enlace «Ver ficha» cuyo href sea url. Esta función no inserta
// el article en la página.
function crearFicha(equipo) {
    const NEWARTICLE = document.createElement("article");
    NEWARTICLE.classList.add("ficha");
    NEWARTICLE.id = equipo.codigo;

    const NEWIMG = document.createElement("img");
    NEWIMG.src = equipo.foto;
    NEWIMG.alt = equipo.nombre;

    const NEWNAME = document.createElement("h3");
    NEWNAME.textContent = equipo.nombre;

    const NEWCODE = document.createElement("span");
    NEWCODE.classList.add("codigo");
    NEWCODE.textContent = equipo.codigo;

    const NEWLINK = document.createElement("a");
    NEWLINK.href = equipo.url;
    NEWLINK.textContent = "Ver ficha";

    NEWARTICLE.append(NEWIMG, NEWNAME, NEWCODE, NEWLINK);
    return NEWARTICLE;
}

// 2.2 · 1,25 pt
// Añade a la ficha recibida un p de clase estado. Si prestadoA está vacío, escribe
// «Disponible» y añade a la ficha la clase libre. En caso contrario, escribe «Prestado a »
// seguido del valor de equipo.prestadoA y añade a la ficha la clase prestado.
// Añade al final un botón de clase prestar con texto «Prestar» si está libre,
// o uno de clase devolver con texto «Devolver» si está prestado.
function marcarEstado(ficha, equipo) {
    const STATUS = document.createElement("p");
    STATUS.classList.add("estado");
    const BUTTON = document.createElement("button");
    BUTTON.type = "button";

    if (equipo.prestadoA === "") {
        STATUS.textContent = "Disponible";
        ficha.classList.add("libre");
        BUTTON.classList.add("prestar");
        BUTTON.textContent = "Prestar";
    } else {
        STATUS.textContent = "Prestado a " + equipo.prestadoA;
        ficha.classList.add("prestado");
        BUTTON.classList.add("devolver");
        BUTTON.textContent = "Devolver";
    }

    ficha.append(STATUS, BUTTON);
}

// 2.3 · 1 pt
// Vacía solo los contenedores .lista. Recorre equipos, llama a crearFicha y a
// marcarEstado para cada objeto e inserta la ficha en la lista de su sección. El valor de
// seccion coincide con el id del section. Respeta el orden del array dentro de cada grupo
// y evita duplicados al repetir la llamada.
function pintarCatalogo(equipos) {
    const LISTS = document.querySelectorAll("#catalogo .lista");
    for (let i = 0; i < LISTS.length; i++) {
        LISTS[i].replaceChildren();
    }

    for (let i = 0; i < equipos.length; i++) {
        const LIST = document.querySelector("#" + equipos[i].seccion + " .lista");
        const NEWITEM = crearFicha(equipos[i]);
        marcarEstado(NEWITEM, equipos[i]);
        LIST.append(NEWITEM);
    }
}

// 2.4 · 1 pt
// Trabaja con las fichas del DOM. En el .resumen de cada sección muestra las libres y el
// total con el formato «1 de 3 disponibles». Añade la clase agotada a las secciones sin
// equipos libres y quítala en las demás. Actualiza también los tres contadores globales
// #total, #prestados y #disponibles.
function resumirSecciones() {
    const SECTIONS = document.querySelectorAll("#catalogo section");
    for (let i = 0; i < SECTIONS.length; i++) {
        const FREE = SECTIONS[i].querySelectorAll(".ficha.libre").length;
        const TOTAL = SECTIONS[i].querySelectorAll(".ficha").length;
        SECTIONS[i].querySelector(".resumen").textContent = FREE + " de " + TOTAL + " disponibles";
        // Con true añade la clase y con false la quita.
        SECTIONS[i].classList.toggle("agotada", FREE === 0);
    }

    const CATALOG = document.querySelector("#catalogo");
    document.querySelector("#total").textContent = CATALOG.querySelectorAll(".ficha").length;
    document.querySelector("#prestados").textContent = CATALOG.querySelectorAll(".ficha.prestado").length;
    document.querySelector("#disponibles").textContent = CATALOG.querySelectorAll(".ficha.libre").length;
}

// 2.5 · 1,25 pt
// Vacía #registro y recorre las fichas prestadas en el orden del DOM. Por cada una crea
// un li con un enlace interno a la ficha. Usa el formato
// «{código} · {nombre del equipo} · Prestado a {persona}» con los datos de cada ficha.
// El href será «#{código}». Si no hay préstamos, muestra un único li con «Sin préstamos activos».
function crearRegistro() {
    const REGISTER = document.querySelector("#registro");
    const BORROWED = document.querySelectorAll("#catalogo .ficha.prestado");
    REGISTER.replaceChildren();

    if (BORROWED.length === 0) {
        const NEWLI = document.createElement("li");
        NEWLI.textContent = "Sin préstamos activos";
        REGISTER.append(NEWLI);
        return;
    }

    for (let i = 0; i < BORROWED.length; i++) {
        const CODE = BORROWED[i].querySelector(".codigo").textContent;
        const NAME = BORROWED[i].querySelector("h3").textContent;
        // .estado ya contiene «Prestado a {persona}».
        const STATUS = BORROWED[i].querySelector(".estado").textContent;

        const NEWLINK = document.createElement("a");
        NEWLINK.href = "#" + CODE;
        NEWLINK.textContent = CODE + " · " + NAME + " · " + STATUS;

        const NEWLI = document.createElement("li");
        NEWLI.append(NEWLINK);
        REGISTER.append(NEWLI);
    }
}

// Arranque proporcionado. El catálogo se dibuja después de recibir el JSON.
async function iniciarPrestamos() {
    let equipos;
    try {
        const respuesta = await fetch("./material.json");
        if (!respuesta.ok) throw new Error("Error HTTP " + respuesta.status);
        equipos = await respuesta.json();
    } catch (error) {
        document.querySelector("#avisoCarga").textContent =
            "No se pudo cargar material.json. Abre la dirección que indica node server.js.";
        console.error(error);
        return;
    }
    function actualizarPantalla() {
        pintarCatalogo(equipos);
        resumirSecciones();
        crearRegistro();
    }
    actualizarPantalla();

    // Diálogo y listeners proporcionados. El formulario devuelve el nombre al confirmar.
    const dialogo = document.querySelector("#dialogoPrestamo");
    const formulario = document.querySelector("#formPrestamo");
    const nombre = document.querySelector("#nombrePrestamo");
    document.querySelector("#cancelarPrestamo").addEventListener("click", () => dialogo.close());

    function pedirNombre(equipo) {
        formulario.reset();
        dialogo.returnValue = "";
        document.querySelector("#equipoPrestamo").textContent = equipo.codigo + " · " + equipo.nombre;
        return new Promise((resolver) => {
            dialogo.addEventListener("close", () => {
                resolver(dialogo.returnValue === "confirmar" ? nombre.value.trim() : "");
            }, { once: true });
            dialogo.showModal();
        });
    }

    let guardando = false;
    // Listener de clic y guardado proporcionados. También funciona con las fichas recién creadas.
    document.querySelector("#catalogo").addEventListener("click", async (evento) => {
        if (guardando) return;
        const boton = evento.target.closest("button.prestar, button.devolver");
        if (!boton) return;
        const ficha = boton.closest("article.ficha");
        if (!ficha) return;
        const equipo = equipos.find((item) => item.codigo === ficha.id);
        if (!equipo) return;

        let nuevo;
        if (boton.classList.contains("prestar") && equipo.prestadoA === "") {
            nuevo = await pedirNombre(equipo);
            if (!nuevo) return;
        } else if (boton.classList.contains("devolver") && equipo.prestadoA !== "") {
            nuevo = "";
        } else {
            return;
        }
        guardando = true;
        const aviso = document.querySelector("#avisoCarga");
        aviso.textContent = "";
        try {
            const respuesta = await fetch("./prestamos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ codigo: equipo.codigo, anterior: equipo.prestadoA, nuevo })
            });
            if (!respuesta.ok) throw new Error(await respuesta.text());
            equipos = await respuesta.json();
        } catch (error) {
            aviso.textContent = "No se ha podido confirmar el cambio. " + error.message;
            return;
        } finally {
            guardando = false;
        }
        actualizarPantalla();
        document.getElementById(equipo.codigo)?.querySelector("button")?.focus();
    });
}
iniciarPrestamos();
