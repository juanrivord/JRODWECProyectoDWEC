# ⛏️ Inventario de Minecraft — Entrega DOM 1

> **Desarrollo Web en Entorno Cliente (DWEC) · UT4 · DOM**
> Parte del inventario de la Entrega 1 y lo convierte en una página web: el inventario se carga desde `inventario.json`, se muestra con el DOM y se pueden añadir y eliminar objetos. Los cambios se guardan en el archivo a través de un servidor Node.

---

## 🚀 Puesta en marcha

**Requisitos:** [Node.js](https://nodejs.org/) 18 o superior. No hace falta `npm install`, porque el servidor solo usa módulos propios de Node.

1. Abre una terminal **dentro de la carpeta del proyecto** (donde está `package.json`).
2. Arranca el servidor:
   ```bash
   npm start
   ```
3. Abre en el navegador **http://127.0.0.1:3000/**
4. Para pararlo, pulsa `Ctrl + C` en la terminal.

> ⚠️ La página tiene que abrirse desde el servidor, no haciendo doble clic en `index.html`. Si no, `fetch()` no puede leer ni guardar el inventario.

> ⚠️ El servidor lee `inventario.json` **al arrancar**. Si editas el archivo a mano, reinicia el servidor para ver los cambios.

**Problemas habituales en Windows**

| Error | Solución |
|---|---|
| `npm.ps1 no se puede cargar ... la ejecución de scripts está deshabilitada` | Usa `npm.cmd start` o ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `ENOENT: no such file or directory ... package.json` | No estás en la carpeta del proyecto: haz `cd` a ella |
| `EADDRINUSE :::3000` | Ya hay otro servidor en el puerto 3000: ciérralo con `Ctrl + C` |

---

## 📁 Estructura del proyecto

```text
Entrega2/
├── server.js          # Servidor Node: sirve la web y lee/guarda inventario.json
├── package.json       # Script "npm start"
├── inventario.json    # Datos: matriz 4 x 9
├── README.md
└── src/
    ├── index.html     # Estructura: cabecera, cuadrícula y formularios <dialog>
    ├── style.css      # Estilos
    └── main.js        # Clase Item, comunicación con el servidor, lógica y DOM
```

---

## 🗺️ Formato de `inventario.json`

Una matriz de **4 filas × 9 columnas**. La fila `0` es la **barra de accesos rápidos** y las filas `1` a `3` son el **inventario principal**. Las casillas vacías son `null`.

```json
[
  [
    { "name": "Piedra", "description": "Trozo sólido de roca dura", "quantity": 60, "maxStack": 64 },
    null,
    ...
  ],
  ...
]
```

| Campo | Significado |
|---|---|
| `name` | Nombre del objeto |
| `description` | Descripción |
| `quantity` | Cantidad actual en esa casilla |
| `maxStack` | Máximo de unidades por casilla |

### Datos de prueba incluidos

| Posición | Objeto | Cantidad |
|:---:|---|:---:|
| `[0][0]` | Piedra | 60/64 |
| `[0][1]` | Espada de diamante | 1/1 |
| `[0][4]` | Antorcha | 16/64 |
| `[0][7]` | Pan | 8/64 |
| `[1][0]` | Piedra | 64/64 |
| `[1][1]` | Manzana | 5/64 |
| `[2][3]` | Pico de hierro | 1/1 |
| `[2][7]` | Carbón | 30/64 |
| `[3][0]` | Perla de Ender | 12/16 |

---

## 🌐 Servidor (`server.js`)

| Ruta | Método | Qué hace |
|---|---|---|
| `/`, `/style.css`, `/main.js` | GET | Sirve los archivos de `src/` |
| `/inventario` | GET | Devuelve la matriz guardada |
| `/inventario` | POST | Recibe la matriz completa y la guarda en `inventario.json` |

Para no dejar el archivo a medias, se escribe primero en `inventario.tmp` y después se renombra. Los guardados se ponen en cola para que dos peticiones no escriban a la vez.

---

## 🧱 Organización de `main.js`

**1. Clase `Item`.** Es la de la Entrega 1, con algunos añadidos:
- `quantityText` devuelve el texto `"7/64"`.
- `freeSpace` dice cuántas unidades caben todavía en el stack.
- `toJSON()` y `fromJSON()` pasan el objeto a JSON y al revés. En el JSON se guarda `quantity`, no `_quantity`.
- El setter de `quantity` mantiene la cantidad entre `0` y `maxStack`.

**2. Comunicación con el servidor**
- `loadInventory()` hace `fetch` GET y convierte cada casilla en un `Item` o `null`.
- `saveInventory(matriz)` hace `fetch` POST. La variable `inventory` solo se actualiza cuando el servidor confirma el guardado.

**3. Lógica del inventario (sin DOM)**
- `findItemInInventory(nombre)` busca sin distinguir mayúsculas.
- `distributeItem(...)` reparte unidades: primero rellena los stacks del mismo objeto que tengan hueco y después usa los huecos libres. Devuelve las unidades añadidas y las que no caben.
- `addItem(...)` y `removeUnits(...)` trabajan sobre una **copia** del inventario. La copia se guarda en el servidor y solo pasa a ser el inventario real si el guardado sale bien.

**4. DOM**
- `renderInventory()` y `createItemDOM()` crean las 36 casillas (`div.casilla` con `data-row` y `data-col`).
- `addToInventory()` y el `submit` de `#formAnadir` llevan el formulario de añadir en dos pasos.
- `selectSlot()`, `removeFromInventory()` y el `submit` de `#formEliminar` llevan la selección y la eliminación de unidades.
- `showMessage()` muestra el resultado junto a la cuadrícula.

---

## 🕹️ Uso

### Añadir al inventario
1. Pulsa **«Añadir al inventario»** y escribe el nombre del objeto. Después pulsa **«Continuar»**.
2. Lo que aparece depende del objeto:
   - **Si ya existe**, solo se pide la cantidad. La descripción y el máximo por stack se toman del objeto que ya está en el inventario.
   - **Si es nuevo**, se piden la descripción, el máximo por stack y la cantidad.
3. Pulsa **«Añadir»**. Se guarda en el servidor, se actualiza la cuadrícula y aparece el resultado debajo. Si no cabe todo, el aviso indica cuántas unidades se han quedado fuera.

### Eliminar unidades (ampliación)
1. Haz clic en una casilla ocupada para seleccionarla. Queda resaltada y se activa **«Eliminar unidades»**.
2. Indica cuántas unidades quieres quitar, entre 1 y la cantidad disponible.
3. Si la cantidad llega a 0, la casilla queda vacía (`null`).

**Cancelar** cierra cualquiera de los formularios sin hacer cambios.

---

## ✅ Pruebas (con los datos de prueba)

| Prueba | Pasos | Resultado esperado |
|---|---|---|
| Carga desde JSON | Cambia en el JSON la cantidad de `[0][7]` (Pan) a `5` y reinicia el servidor | La casilla muestra **Pan 5/64** |
| Objeto conocido | Añade `7` de **Piedra** | `[0][0]` Piedra **64/64** y en el primer hueco libre (`[0][2]`) Piedra **3/64** |
| Objeto nuevo | Añade `20` de **Madera** con máximo `16` | Dos casillas nuevas: Madera **16/16** y **4/16** |
| Espacio insuficiente | Llena el inventario dejando un hueco y Piedra 60/64, y añade `70` de Piedra | Dos stacks de Piedra **64/64** y aviso de **2 unidades sin colocar** |
| Eliminar parte | Selecciona una casilla con 7 unidades y elimina `3` | La casilla queda con **4** |
| Eliminar todo | Elimina todas las unidades de una casilla | La casilla queda vacía |
| Persistencia | Recarga la página después de cualquier cambio | Los cambios siguen ahí |
