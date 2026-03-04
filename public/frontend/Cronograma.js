const API_URL = "http://firts-project.test/api";

const token = localStorage.getItem("token");
const taskList = document.getElementById("taskList");


/* ============================= */
/* CARGAR CRONOGRAMA */
/* ============================= */

async function cargarCronograma() {
    try {

        const response = await fetch(`${API_URL}/cronograma`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            console.error("Error cargando cronograma");
            return;
        }

        const data = await response.json();
        const tareas = data.cronograma;

        taskList.innerHTML = "";

        if (tareas.length === 0) {
            taskList.innerHTML = "<p>No hay tareas registradas.</p>";
            return;
        }

        tareas.forEach(tarea => {

            const claseEstado = tarea.estado === "Completada"
                ? "status completada"
                : "status pendiente";

            taskList.innerHTML += `
                <div class="task-item">

                    <span class="dot" style="background:${tarea.color};"></span>

                    <div class="task-info">
                        <h3>${tarea.titulo}</h3>
                        <p>Materia: ${tarea.materia}</p>
                    </div>

                    <div class="task-meta">
                        <span class="${claseEstado}"
                            onclick="cambiarEstado(${tarea.id_tarea}, this)">
                            ${tarea.estado}
                        </span>
                        <p>Fecha de entrega</p>
                        <span class="date">
                            ${formatearFecha(tarea.fecha_entrega)}
                        </span>
                    </div>

                </div>
            `;
        });

    } catch (error) {
        console.error("Error:", error);
    }
}


/* ============================= */
/* CAMBIAR ESTADO */
/* ============================= */

async function cambiarEstado(id, elemento) {

    try {

        const response = await fetch(`${API_URL}/tareas/${id}/estado`, {
            method: "PATCH",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            alert("Error cambiando estado");
            return;
        }

        const data = await response.json();

        if (data.tarea.estado === "Completada") {
            elemento.classList.remove("pendiente");
            elemento.classList.add("completada");
        } else {
            elemento.classList.remove("completada");
            elemento.classList.add("pendiente");
        }

        elemento.textContent = data.tarea.estado;

    } catch (error) {
        alert("Error de conexión");
    }
}


/* ============================= */
/* FORMATEAR FECHA */
/* ============================= */

function formatearFecha(fecha) {
    const date = new Date(fecha);
    return date.toLocaleDateString("es-ES");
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


/* ============================= */
/* INICIAR */
/* ============================= */

document.addEventListener("DOMContentLoaded", cargarCronograma);

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});
