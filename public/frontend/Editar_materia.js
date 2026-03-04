const API_URL = "http://firts-project.test/api";

const form = document.getElementById("materiaForm");

const idMateria = localStorage.getItem("materiaEditar");
const token = localStorage.getItem("token");
const idUsuario = localStorage.getItem("id_usuario");

if (!idMateria) {
    window.location.href = "Materias.html";
}

// 🔹 CARGAR DATOS ACTUALES
document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch(`${API_URL}/materias/${idUsuario}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const materias = await response.json();

        const materia = materias.find(m => m.id_materia == idMateria);

        if (!materia) {
            alert("Materia no encontrada");
            window.location.href = "Materias.html";
            return;
        }

        document.getElementById("nombre").value = materia.nombre;
        document.getElementById("profesor").value = materia.profesor;
        document.getElementById("color").value = materia.color;

    } catch (error) {
        console.error("Error cargando materia:", error);
    }
});


// 🔹 ACTUALIZAR (PUT)
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const profesor = document.getElementById("profesor").value;
    const color = document.getElementById("color").value;

    try {
        const response = await fetch(`${API_URL}/materias/${idMateria}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombre,
                profesor: profesor,
                color: color
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            alert("Error actualizando materia");
            return;
        }

        const successMessage = document.getElementById("successMessage");
        successMessage.classList.add("show");

        setTimeout(() => {
            localStorage.removeItem("materiaEditar");
            window.location.href = "Materias.html";
        }, 1500);

    } catch (error) {
        console.error("Error:", error);
        alert("Error de conexión");
    }
});


// Cancelar
document.querySelector(".cancelar").addEventListener("click", () => {
    window.location.href = "Materias.html";
});

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});