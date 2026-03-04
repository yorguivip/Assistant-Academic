const API_URL = "http://firts-project.test/api";

const token = localStorage.getItem("token");
const idUsuario = localStorage.getItem("id_usuario");

const miniCronograma = document.getElementById("miniCronograma");
const miniMaterias = document.getElementById("miniMaterias");

document.addEventListener("DOMContentLoaded", () => {
    cargarMiniCronograma();
    cargarMiniMaterias();
});

// Mini cronograma: solo las próximas 3 tareas, ordenadas por fecha de entrega
async function cargarMiniCronograma() {
    try {
        const response = await fetch(`${API_URL}/cronograma`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();
        const tareas = data.cronograma;

        miniCronograma.innerHTML = "";

        if (!tareas || tareas.length === 0) {
            miniCronograma.innerHTML = "<p>No hay tareas próximas</p>";
            return;
        }

        tareas.slice(0, 3).forEach(tarea => {

            const badgeClass = tarea.estado === "Completada"
                ? "badge completada"
                : "badge pendiente";

            miniCronograma.innerHTML += `
    <div class="task">
        <div>
            <div class="task-title">
                <span class="mini-dot" style="background:${tarea.color}"></span>
                <strong>${tarea.titulo}</strong>
            </div>
            <p>${tarea.materia} · ${formatearFecha(tarea.fecha_entrega)}</p>
        </div>
        <span class="${badgeClass}">
            ${tarea.estado}
        </span>
    </div>
`;
        });

    } catch (error) {
        console.error("Error cargando cronograma:", error);
    }
}

/* ============================= */
/* MINI MATERIAS */
/* ============================= */

async function cargarMiniMaterias() {
    try {
        const response = await fetch(`${API_URL}/materias/${idUsuario}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const materias = await response.json();

        miniMaterias.innerHTML = "";

        materias.slice(0, 4).forEach(materia => {
            miniMaterias.innerHTML += `
                <span class="subject-mini">
                    <span class="dot" style="background:${materia.color}"></span>
                    ${materia.nombre}
                </span>
            `;
        });

    } catch (error) {
        console.error("Error cargando materias:", error);
    }
}

/* ============================= */
/* FORMATEAR FECHA */
/* ============================= */

function formatearFecha(fecha) {
    const date = new Date(fecha);
    return date.toLocaleDateString("es-ES");
}

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});