# 📝 Lista de Tareas - Proyecto JS DOM

¡Bienvenido! Este es un proyecto sencillo pero elegante de una **Lista de Tareas** (To-Do List) construido con tecnologías web fundamentales. El objetivo es demostrar cómo manipular el DOM (Document Object Model) utilizando JavaScript para crear una aplicación interactiva.

---

## 🛠️ Tecnologías Utilizadas

Este proyecto utiliza las siguientes tecnologías:

*   **HTML5**: Para la estructura semántica del contenido.
*   **CSS3**: Para el diseño visual, incluyendo sombras suaves, transiciones y una tipografía moderna.
*   **JavaScript (Vanilla)**: Para la lógica de la aplicación y la manipulación del DOM.

---

## 📂 Estructura del Proyecto

El proyecto consta de tres archivos principales:

*   `index.html`: El esqueleto de la aplicación.
*   `styles.css`: Las reglas de estilo para que se vea bonito.
*   `app.js`: El cerebro que hace que funcione.

---

## 📖 Explicación Detallada Paso a Paso

A continuación, explicamos cómo funciona cada parte del código.

### 1. Estructura HTML (`index.html`)

El archivo HTML define la interfaz de usuario.

*   **`<section>`**: Contenedor principal de la aplicación.
*   **Inputs**:
    *   `<label>`: Etiqueta para el campo de texto.
    *   `<input type="text" id="name">`: El campo donde el usuario escribe su tarea.
    *   `<button>`: El botón que el usuario presiona para agregar la tarea.
*   **Lista**:
    *   `<ul>`: Una lista desordenada vacía donde se irán agregando las tareas dinámicamente.
*   **Script**:
    *   `<script src="app.js"></script>`: Conecta nuestro archivo de lógica JavaScript al final del cuerpo para asegurar que el HTML se cargue primero.

### 2. Estilos CSS (`styles.css`)

El diseño se centra en la limpieza y la usabilidad.

*   **Tipografía**: Se usa `Segoe UI` para un look moderno y legible.
*   **Contenedor**: La clase `.container` (aunque no está explícita en el HTML actual, los estilos están preparados) o los elementos generales tienen sombras (`box-shadow`) y bordes redondeados (`border-radius`) para dar una sensación de profundidad y suavidad.
*   **Interactividad**:
    *   Los botones y enlaces tienen transiciones (`transition`) suaves al pasar el mouse (`:hover`), cambiando de color o elevándose ligeramente.
    *   El botón de agregar es verde (`#2ecc71`), un color que invita a la acción positiva.

### 3. Lógica JavaScript (`app.js`)

Aquí es donde ocurre la magia. El código está dividido en tres partes clave:

#### A. Selección de Elementos
Primero, "agarramos" los elementos del HTML que necesitamos manipular usando `document.querySelector`:

```javascript
const buttonTarea = document.querySelector('button'); // El botón
const inputTarea = document.querySelector('input');   // El campo de texto
const listaTareas = document.querySelector('ul');     // La lista donde irán las tareas
```

#### B. La Función `agregarTarea`
Esta función define qué sucede cuando queremos añadir una nueva tarea:

1.  **Validación**: Verificamos si el input está vacío. Si lo está, no hacemos nada (`return`).
    ```javascript
    if (inputTarea.value.trim() === "") { return; }
    ```
2.  **Captura**: Guardamos el texto que escribió el usuario.
    ```javascript
    const tarea = inputTarea.value;
    ```
3.  **Creación**: Creamos un nuevo elemento de lista (`<li>`) en memoria.
    ```javascript
    const listItem = document.createElement('li');
    ```
4.  **Asignación**: Ponemos el texto dentro del nuevo `<li>`.
    ```javascript
    listItem.textContent = tarea;
    ```
5.  **Inserción**: Agregamos el `<li>` (que ya tiene texto) dentro de la `<ul>` (la lista en la página).
    ```javascript
    listaTareas.appendChild(listItem);
    ```
6.  **Limpieza**: Borramos el texto del input para que esté listo para la siguiente tarea.
    ```javascript
    inputTarea.value = "";
    ```

#### C. El Event Listener
Finalmente, conectamos el botón con la función. Le decimos al botón: "Cuando te hagan **click**, ejecuta la función **agregarTarea**".

```javascript
buttonTarea.addEventListener('click', agregarTarea);
```

---

## 🚀 Cómo Usar

1.  Descarga o clona este proyecto.
2.  Abre el archivo `index.html` en tu navegador web favorito.
3.  Escribe una tarea en el campo de texto.
4.  Haz clic en el botón "click me".
5.  ¡Observa cómo tu tarea aparece en la lista!

---

¡Gracias por revisar este proyecto! Es un excelente punto de partida para aprender sobre la manipulación del DOM.
