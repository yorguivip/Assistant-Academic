const API_URL = "http://firts-project.test/api";

const token = localStorage.getItem("token");
const idUsuario = localStorage.getItem("id_usuario");
const idTarea = localStorage.getItem("tareaEditar");

const form = document.getElementById("taskForm");

const inputTitulo = document.getElementById("titulo");
const inputDescripcion = document.getElementById("descripcion");
const selectMateria = document.getElementById("materia");
const inputFecha = document.getElementById("fecha");
const selectEstado = document.getElementById("estado");


/* ============================= */
/* CARGAR MATERIAS */
/* ============================= */

async function cargarMaterias() {
    try {
        const response = await fetch(`${API_URL}/materias/${idUsuario}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const materias = await response.json();
        selectMateria.innerHTML = "";

        materias.forEach(materia => {
            selectMateria.innerHTML += `
                <option value="${materia.id_materia}">
                    ${materia.nombre}
                </option>
            `;
        });

    } catch (error) {
        console.error("Error cargando materias:", error);
    }
}


/* ============================= */
/* CARGAR DATOS DE LA TAREA */
/* ============================= */

async function cargarDatosTarea() {
    try {

        const response = await fetch(`${API_URL}/tarea/${idTarea}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            console.error("No se encontró la tarea");
            return;
        }

        const tarea = await response.json();

        inputTitulo.value = tarea.titulo;
        inputDescripcion.value = tarea.descripcion ?? "";
        inputFecha.value = tarea.fecha_entrega;
        selectEstado.value = tarea.estado;
        selectMateria.value = tarea.id_materia;

    } catch (error) {
        console.error("Error cargando tarea:", error);
    }
}


/* ============================= */
/* ACTUALIZAR TAREA */
/* ============================= */

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {

        const response = await fetch(`${API_URL}/tareas/${idTarea}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                titulo: inputTitulo.value,
                descripcion: inputDescripcion.value,
                fecha_entrega: inputFecha.value,
                estado: selectEstado.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Error actualizando tarea");
            console.error(data);
            return;
        }

        const successMessage = document.getElementById("successMessage");
        successMessage.classList.add("show");

        setTimeout(() => {
            window.location.href = "Tareas.html";
        }, 1200);

    } catch (error) {
        alert("Error de conexión");
    }
});


/* ============================= */
/* CANCELAR */
/* ============================= */

document.querySelector(".cancelar").addEventListener("click", () => {
    window.location.href = "Tareas.html";
});


/* ============================= */
/* INICIAR */
/* ============================= */

document.addEventListener("DOMContentLoaded", async () => {
    await cargarMaterias();
    await cargarDatosTarea();
});

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});