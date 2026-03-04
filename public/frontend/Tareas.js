const API_URL = "http://firts-project.test/api";

const token = localStorage.getItem("token");
const idUsuario = localStorage.getItem("id_usuario");

const listaMaterias = document.getElementById("listaMaterias");
const listaTareas = document.getElementById("listaTareas");

let materiaActivaId = null;
let materiaActivaNombre = null;


/* ============================= */
/* CARGAR MATERIAS */
/* ============================= */

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch(`${API_URL}/materias/${idUsuario}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const materias = await response.json();
        listaMaterias.innerHTML = "";

        materias.forEach((materia, index) => {

            listaMaterias.innerHTML += `
    <div class="subject"
        onclick="seleccionarMateria(this, ${materia.id_materia}, '${materia.nombre}')">

        <span class="subject-dot" style="background:${materia.color}"></span>
        <span class="subject-name">${materia.nombre}</span>

    </div>
`;

            // 🔥 Cargar automáticamente la primera materia
            if (index === 0) {
                materiaActivaId = materia.id_materia;
                materiaActivaNombre = materia.nombre;
            }
        });

        // Activar y cargar primera materia automáticamente
        const primeraMateria = document.querySelector(".subject");
        if (primeraMateria) {
            primeraMateria.classList.add("active");
            cargarTareas(materiaActivaId, materiaActivaNombre);
        }

    } catch (error) {
        console.error("Error cargando materias:", error);
    }
});


/* ============================= */
/* SELECCIONAR MATERIA */
/* ============================= */

function seleccionarMateria(elemento, idMateria, nombreMateria) {

    document.querySelectorAll(".subject").forEach(el =>
        el.classList.remove("active")
    );

    elemento.classList.add("active");

    materiaActivaId = idMateria;
    materiaActivaNombre = nombreMateria;

    cargarTareas(idMateria, nombreMateria);
}


/* ============================= */
/* CARGAR TAREAS */
/* ============================= */

async function cargarTareas(idMateria, nombreMateria) {
    try {
        const response = await fetch(`${API_URL}/tareas/${idMateria}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const tareas = await response.json();

        listaTareas.innerHTML = `<h3>${nombreMateria}</h3>`;

        tareas.forEach(tarea => {

            const claseEstado = tarea.estado === "Completada"
                ? "status completada"
                : "status pendiente";

            listaTareas.innerHTML += `
                <div class="task-card">

                    <div class="task-left">
                        <h4>${tarea.titulo}</h4>
                        <p>${tarea.descripcion ?? ""}</p>

                        <div class="task-actions">
                            <i class="fa-solid fa-pen"
                                onclick="editarTarea(${tarea.id_tarea})"></i>
                            <i class="fa-solid fa-trash"
                                onclick="eliminarTarea(${tarea.id_tarea})"></i>

                            <span class="fecha">
                                Entrega <strong>${tarea.fecha_entrega}</strong>
                            </span>
                        </div>
                    </div>

                    <div class="task-right">
                        <span class="cambiar-label">Cambiar Estado</span>
                        <span class="${claseEstado}"
                            onclick="cambiarEstado(${tarea.id_tarea}, this)">
                            ${tarea.estado}
                        </span>
                    </div>

                </div>
            `;
        });

    } catch (error) {
        console.error("Error cargando tareas:", error);
    }
}


/* ============================= */
/* CAMBIAR ESTADO */
/* ============================= */

async function cambiarEstado(id, elementoEstado) {

    try {

        const response = await fetch(`${API_URL}/tareas/${id}/estado`, {
            method: "PATCH",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Error cambiando estado");
            return;
        }

        if (data.tarea.estado === "Completada") {
            elementoEstado.classList.remove("pendiente");
            elementoEstado.classList.add("completada");
        } else {
            elementoEstado.classList.remove("completada");
            elementoEstado.classList.add("pendiente");
        }

        elementoEstado.textContent = data.tarea.estado;

    } catch (error) {
        alert("Error de conexión");
    }
}


/* ============================= */
/* ELIMINAR */
/* ============================= */

async function eliminarTarea(id) {
    if (!confirm("¿Eliminar tarea?")) return;

    await fetch(`${API_URL}/tareas/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    cargarTareas(materiaActivaId, materiaActivaNombre);
}


/* ============================= */
/* EDITAR */
/* ============================= */

function editarTarea(id) {
    localStorage.setItem("tareaEditar", id);
    window.location.href = "Editar_tarea.html";
}


/* ============================= */
/* NAVEGACIÓN */
/* ============================= */

document.querySelector('.add-btn').addEventListener('click', () => {
    window.location.href = 'Agregar_tarea.html';
});

// document.getElementById('btn-perfil').addEventListener('click', () => {
//     window.location.href = 'Perfil.html';
// });

// document.getElementById('btn-configuracion').addEventListener('click', () => {
//     window.location.href = 'Configuracion.html';
// });

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});
