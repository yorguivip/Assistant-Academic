const API_URL = "http://firts-project.test/api";

const form = document.getElementById('materiaForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    console.log("Submit ejecutado");

    const nombre = document.getElementById('nombre').value;
    const profesor = document.getElementById('profesor').value;
    const color = document.getElementById('color').value;

    const id_usuario = localStorage.getItem("id_usuario");
    const token = localStorage.getItem("token");

    try {
        const response = await fetch(`${API_URL}/materias`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                id_usuario,
                nombre,
                profesor,
                color
            })
        });

        const data = await response.json();

        console.log("Respuesta:", data);

        if (!response.ok) {
            alert("Error guardando materia");
            return;
        }

        window.location.href = 'Materias.html';

    } catch (error) {
        console.error("Error:", error);
        alert("Error de conexión con el servidor");
    }
});

document.querySelector('.cancelar').addEventListener('click', () => {
    window.location.href = 'Materias.html';
});

document.querySelector('.logout').addEventListener('click', () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id_usuario");
    window.location.href = "Login.html"; // ajusta si tu login está en otra ruta
});