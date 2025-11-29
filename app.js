// document.querySelector() selecciona el primer elemento que coincida con el selector, 

const buttonTarea = document.querySelector('button');
const inputTarea = document.querySelector('input');
const listaTareas = document.querySelector('ul');

// Funcion para agregar tareas
function agregarTarea() {
    // Condicional para que no se agregue una tarea vacia
    if (inputTarea.value.trim() === "") {
        return;
    }
    // const tarea = inputTarea.value; recupera el valor del input 
    const tarea = inputTarea.value;
    // const listItem = document.createElement('li'); crea un elemento li
    const listItem = document.createElement('li');
    // listItem.textContent = tarea; agrega el texto de la tarea al elemento li
    listItem.textContent = tarea;
    // listaTareas.appendChild(listItem); agrega el elemento li a la lista
    listaTareas.appendChild(listItem);
    // inputTarea.value = ""; limpia el input
    inputTarea.value = "";
}

// addEventListener es una funcion que permite agregar un evento a un elemento, en este caso un click, 
// al hacer click se ejecuta la funcion agregarTarea
buttonTarea.addEventListener('click', agregarTarea);