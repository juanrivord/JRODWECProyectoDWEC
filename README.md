# Proyecto DWEC · Juan Rivera Ordóñez

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-18+-5FA04E?logo=nodedotjs&logoColor=white)

Repositorio de la asignatura **Desarrollo Web en Entorno Cliente (DWEC)** de 2.º del CFGS en Desarrollo de Aplicaciones Web, I.E.S. Los Sauces (curso 2026-2027).

Reúne los ejercicios de cada unidad, las entregas evaluables y los exámenes, todo en JavaScript sin frameworks ni dependencias externas.

## Índice

- [Contenido](#contenido)
- [Entregas](#entregas)
- [Ejercicios por unidad](#ejercicios-por-unidad)
- [Exámenes](#exámenes)
- [Estructura](#estructura)
- [Puesta en marcha](#puesta-en-marcha)
- [Tecnologías](#tecnologías)
- [Autor](#autor)

## Contenido

| Carpeta | Tema | Contenido |
|---------|------|-----------|
| [`UT2`](UT2/) | Fundamentos de JavaScript | Diálogos, operadores, matrices, clases, objetos del navegador y temporizadores |
| [`UT3`](UT3/) | JSON y almacenamiento | Conversión de objetos, `fetch` y `localStorage` |
| [`UT4`](UT4/) | DOM y eventos | Selección y modificación de elementos, eventos y servidor Node |
| [`UT5`](UT5/) | Validación de formularios | Restricciones HTML, API de validación y expresiones regulares |
| [`Entregas`](Entregas/) | Prácticas evaluables | Inventario de Minecraft, en consola y con DOM |
| [`Examenes`](Examenes/) | Exámenes | Exámenes 1 y 2 |

## Entregas

Las dos entregas desarrollan un **inventario de Minecraft** de 4 × 9 casillas. Cada una incluye su enunciado en PDF y su propia documentación.

| Entrega | Descripción | Documentación |
|---------|-------------|---------------|
| 1 | Inventario en consola con menú: mostrar, buscar, añadir, mover y eliminar objetos. Usa una clase `Item` y una matriz de objetos. | [README](Entregas/Entrega1/README.md) |
| 2 | Inventario como página web: carga los datos desde JSON, los muestra con el DOM y permite añadir y eliminar unidades. Los cambios se guardan mediante un servidor Node. | [README](Entregas/Entrega2/README.md) |

## Ejercicios por unidad

### UT2 · Fundamentos de JavaScript

| Nº | Ejercicio | Contenido |
|----|-----------|-----------|
| 1 | [hello_world](UT2/1.hello_world/) | `alert`, `confirm`, `prompt` y `typeof` |
| 2 | [Calculator](UT2/2.Calculator/) | Calculadora que interpreta una operación escrita como texto |
| 3 | [matrix](UT2/3.matrix/) | Matriz de 5 × 5 con números aleatorios |
| 4 | [clases](UT2/4.clases/) | Clase `Producto` con constructor |
| 5 | [navigator](UT2/5.navigator/) | Objetos `navigator`, `location`, `history` y `screen` |
| 6 | [temporizadores](UT2/6.temporizadores/) | `setTimeout` y `clearTimeout` |

### UT3 · JSON y almacenamiento

| Nº | Ejercicio | Contenido |
|----|-----------|-----------|
| 1 | [perfil](UT3/7.EjerciciosJSON/1.perfil/) | Conversión de un objeto a texto con `JSON.stringify` |
| 2 | [preferencias](UT3/7.EjerciciosJSON/2.preferencias/) | Lectura de un JSON con `fetch` y guardado en `localStorage` |
| 3 | [objetos](UT3/7.EjerciciosJSON/3.objetos/) | Objetos anidados: estadísticas, posición e inventario |
| 4 | [tienda](UT3/7.EjerciciosJSON/4.tienda/) | Recorrido, filtrado y compra de productos de una tienda |
| 5 | [partida](UT3/7.EjerciciosJSON/5.partida/) | Partida con varios jugadores, sus estadísticas e inventarios |

### UT4 · DOM y eventos

**[Tema 4.1](UT4/Tema%204.1/): selección y contenido**

| Nº | Contenido |
|----|-----------|
| 1 | Selección por identificador y comprobación de elementos inexistentes |
| 2 | `querySelector` dentro de una sección |
| 3 | `querySelectorAll` y recorrido de listas |
| 4 | `Array.from` y filtrado de enlaces por su texto |
| 5 | Actualización de una ficha de producto a partir de un objeto |
| 6 | Diferencias entre `textContent` e `innerHTML` |
| 7 | Lectura y validación de campos para calcular un pedido |

**[Tema 4.2](UT4/Tema%204.2/): atributos, estilos y estructura**

| Nº | Contenido |
|----|-----------|
| 1 | Atributos, propiedades y `dataset` |
| 2 | `classList`, estilos y `getComputedStyle` |
| 3 | Creación, inserción y eliminación de elementos |
| 4 | Navegación por el DOM: `closest`, `matches`, hermanos e hijos |
| 5 | Catálogo de cursos generado desde un array, con filtro por plazas |

**[Tema 4.3](UT4/Tema%204.3/): eventos**

| Nº | Contenido |
|----|-----------|
| 1 | Lista de tareas con los eventos `click`, `input` y `submit` |
| 2 | Captura, destino, burbujeo y `stopPropagation` |
| 3 | Delegación de eventos para eliminar y marcar tareas |
| 4 | Lista de tareas con el formulario dentro de un `<dialog>` |

**[Proyecto1](UT4/Proyecto1/)**: primer contacto con un servidor Node. La página muestra un contador de piedras y guarda cada cambio en `inventario.json`. El archivo `UT4_Servidor-Node.zip` contiene una versión anterior.

### UT5 · Validación de formularios

Los ejercicios amplían paso a paso un formulario de reserva de entradas. El enunciado está en [PDF](UT5/UT5.2_Validacion_de_formularios.pdf).

| Nº | Contenido |
|----|-----------|
| [1](UT5/Ejercicio%201/) | Restricciones HTML y propiedades de `validity` |
| [2](UT5/Ejercicio%202/) | Eventos `invalid` y `submit` |
| [3](UT5/Ejercicio%203/) | Mensajes propios con `setCustomValidity` |
| [4](UT5/Ejercicio%204/) | Cupón validado con expresión regular y con `pattern` |
| [5](UT5/Ejercicio%205/) | Confirmación del correo comparando dos campos |
| [Reto final](UT5/Reto%20final/) | Formulario con `novalidate`, `reportValidity` y resumen de la reserva |

## Exámenes

| Examen | Ejercicio | Contenido |
|--------|-----------|-----------|
| 1 | 1. Biblioteca de libros | Clases, módulos y recorrido de arrays |
| 1 | 2. Reserva de asientos de cine | Matrices y menú por consola |
| 1 | 3. Depuración de código | Localización y corrección de errores |
| 2 | 1. Jornadas audiovisuales | Recorrido y modificación del DOM |
| 2 | 2. Préstamo de material | Catálogo desde JSON, `<dialog>` y guardado en un servidor Node |

## Estructura

```
JRODWECProyectoDWEC/
├── Entregas/
│   ├── Entrega1/                 # Inventario en consola
│   └── Entrega2/                 # Inventario con DOM y servidor Node
├── Examenes/
│   ├── Examen1_JuanRiveraOrdoñez/
│   └── Examen2_JuanRivera/
├── UT2/                          # Fundamentos de JavaScript
├── UT3/
│   └── 7.EjerciciosJSON/         # JSON, fetch y localStorage
├── UT4/
│   ├── Proyecto1/                # Servidor Node
│   ├── Tema 4.1/                 # Selección y contenido
│   ├── Tema 4.2/                 # Atributos, estilos y estructura
│   └── Tema 4.3/                 # Eventos
├── UT5/                          # Validación de formularios
└── UT4_Servidor-Node.zip
```

## Puesta en marcha

Clona el repositorio:

```bash
git clone https://github.com/juanrivord/JRODWECProyectoDWEC.git
```

La forma de abrir cada ejercicio depende de lo que utilice:

| Tipo | Dónde | Cómo se abre |
|------|-------|--------------|
| Página simple | UT2, UT3 (ejercicio 1), temas 4.1 a 4.3, UT5, Entrega 1 y Examen 2 (ejercicio 1) | Abriendo `index.html` en el navegador |
| Con `fetch` o módulos | UT3 (ejercicios 2 a 5) y Examen 1 | Con un servidor local, por ejemplo la extensión Live Server de Visual Studio Code |
| Con servidor Node | Entrega 2, `UT4/Proyecto1` y Examen 2 (ejercicio 2) | Con `npm start`, como se explica a continuación |

Muchos ejercicios muestran el resultado en la **consola del navegador** (`F12`).

### Proyectos con servidor Node

Requieren [Node.js](https://nodejs.org/) 18 o superior. No hace falta `npm install`, porque solo usan módulos propios de Node.

```bash
cd Entregas/Entrega2
npm start
```

Después, abre <http://127.0.0.1:3000/>. Los tres proyectos usan el puerto 3000, así que solo puede estar en marcha uno a la vez.

## Tecnologías

- JavaScript (ES6+)
- HTML5 y CSS3
- JSON y Web Storage (`localStorage`)
- Node.js (módulos `http` y `fs`)

## Autor

**Juan Rivera Ordóñez**: [github.com/juanrivord](https://github.com/juanrivord) — I.E.S. Los Sauces, 2026-2027
