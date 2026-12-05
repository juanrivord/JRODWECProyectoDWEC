import http from "node:http";
import { readFile, writeFile, rename } from "node:fs/promises";

const archivoInventario = new URL("./inventario.json", import.meta.url);
const archivoTemporal = new URL("./inventario.tmp", import.meta.url);

let inventario = JSON.parse(await readFile(archivoInventario, "utf-8"));

// Funcion para enviar los datos en formato JSON al navegador
function dataJSON(res, datos) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(datos));
}

// Funcion para juntar los datos que llegan en el POST
function leerCuerpoJSON(req) {
  return new Promise((resolve, reject) => {
    let cuerpo = "";
    req.on("data", chunk => {
      cuerpo += chunk;
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(cuerpo));
      } catch {
        reject(new Error("JSON mal formado"));
      }
    });
    req.on("error", reject);
  });
}

// Cola para evitar que dos guardados pisen el archivo a la vez
let guardados = Promise.resolve();

// Funcion para guardar el inventario actualizado en inventario.json
function guardarInventario(nuevoInventario) {
  const guardado = guardados.then(async () => {
    await writeFile(archivoTemporal, JSON.stringify(nuevoInventario, null, 2), "utf-8");
    await rename(archivoTemporal, archivoInventario);
    inventario = nuevoInventario;
    return inventario;
  });

  guardados = guardado.catch(() => {});
  return guardado;
}

// Rutas de los archivos estaticos dentro de la carpeta src
const recursos = {
  "/": ["index.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/main.js": ["main.js", "text/javascript"]
};

// Creacion del servidor
const servidor = http.createServer(async (req, res) => {
  console.log(req.method + " " + req.url);
  const ruta = req.url.split("?")[0];

  // Si piden leer el inventario con el metodo GET
  if (ruta === "/inventario" && req.method === "GET") {
    return dataJSON(res, inventario);
  }

  // Si envian cambios para guardar el inventario con el metodo POST
  if (ruta === "/inventario" && req.method === "POST") {
    try {
      const nuevoInventario = await leerCuerpoJSON(req);
      const guardado = await guardarInventario(nuevoInventario);
      return dataJSON(res, guardado);
    } catch (error) {
      res.statusCode = 500;
      return res.end("Error al guardar el inventario: " + error.message);
    }
  }

  // Comprobar si piden un archivo de la carpeta src
  if (req.method !== "GET" || !Object.hasOwn(recursos, ruta)) {
    res.statusCode = 404;
    return res.end("Recurso no encontrado");
  }

  const [archivo, tipo] = recursos[ruta];

  try {
    const url = new URL("./src/" + archivo, import.meta.url);
    const contenido = await readFile(url);
    res.setHeader("Content-Type", tipo + "; charset=utf-8");
    res.end(contenido);
  } catch {
    res.statusCode = 500;
    res.end("Error al leer el archivo");
  }
});

// Arrancar el servidor en el puerto 3000
servidor.listen(3000, "127.0.0.1", () => {
  console.log("Servidor funcionando en http://127.0.0.1:3000/");
});