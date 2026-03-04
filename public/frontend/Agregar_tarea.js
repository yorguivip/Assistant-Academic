const API_URL = "http://firts-project.test/api";

const token = localStorage.getItem("token");
const idUsuario = localStorage.getItem("id_usuario");

const form = document.getElementById("taskForm");
const materiaSelect = document.getElementById("materiaSelect");

// 🔹 Cargar materias en el select
document.addEventListener("DOMContentLoaded", async () => {

    if (!idUsuario) {
        window.location.href = "Login.html";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/materias/${idUsuario}`);

        if (!response.ok) {
            throw new Error("Error obteniendo materias");
        }

        const materias = await response.json();

        materiaSelect.innerHTML = `<option value="">Seleccione materia</option>`;

        materias.forEach(materia => {
            materiaSelect.innerHTML += `
                <option value="${materia.id_materia}">
                    ${materia.nombre}
                </option>
            `;
        });

    } catch (error) {
        console.error("Error cargando materias:", error);
        materiaSelect.innerHTML = `<option value="">Error cargando materias</option>`;
    }
});


// 🔹 Guardar tarea
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;
    const id_materia = materiaSelect.value;
    const fecha = document.getElementById("fecha").value;
    const estado = document.getElementById("estado").value;

    try {

        const response = await fetch(`${API_URL}/tareas`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                id_usuario: idUsuario,
                id_materia: id_materia,
                titulo: titulo,
                descripcion: descripcion,
                fecha_entrega: fecha,
                estado: estado
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            alert("Error guardando tarea");
            return;
        }

        const successMessage = document.getElementById("successMessage");
        successMessage.classList.add("show");

        setTimeout(() => {
            window.location.href = "Tareas.html";
        }, 1200);

    } catch (error) {
        console.error("Error:", error);
        alert("Error de conexión con el servidor");
    }
});


// 🔹 Cancelar
document.querySelector(".cancelar").addEventListener("click", () => {
    window.location.href = "Tareas.html";
});

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});
