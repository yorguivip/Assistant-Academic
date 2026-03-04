const API_URL = "http://firts-project.test/api";

const idUsuario = localStorage.getItem("id_usuario");

if (!idUsuario) {
    window.location.href = "Login.html";
}

document.addEventListener("DOMContentLoaded", cargarMaterias);

async function cargarMaterias() {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/materias/${idUsuario}`, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const materias = await response.json();

        const tabla = document.getElementById("tablaMaterias");
        tabla.innerHTML = "";

        materias.forEach(materia => {
            tabla.innerHTML += `
    <tr>
        <td>
            <span class="tag" style="background:${materia.color}"></span>
            ${materia.nombre}
        </td>
        <td>${materia.profesor}</td>
        <td>
            <button class="edit" onclick="editarMateria(${materia.id_materia})">
                <i class="fa-solid fa-pen"></i>
            </button>

            <button class="delete" onclick="eliminarMateria(${materia.id_materia})">
                <i class="fa-solid fa-trash"></i>
            </button>
        </td>
    </tr>
`;

        });

    } catch (error) {
        console.error("Error cargando materias:", error);
    }
}

async function eliminarMateria(id) {
    if (!confirm("¿Eliminar esta materia?")) return;

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/materias/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }

        
    });

    cargarMaterias();
}

function editarMateria(id) {
        localStorage.setItem("materiaEditar", id);
        window.location.href = "Editar_materia.html";
}

// Botones de navegación
document.querySelector('.add-btn').addEventListener('click', () => {
    window.location.href = 'Agregar_materia.html';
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