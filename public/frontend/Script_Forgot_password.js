const form = document.getElementById('recoverForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const correo = document.querySelector('input[type="email"]').value;

    try {
        const response = await fetch("http://firts-project.test/api/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ correo })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        // Guardamos el id del usuario para usarlo en cambiar contraseña
        localStorage.setItem("id_usuario_recuperacion", data.id_usuario);

        // Redirigir
        window.location.href = "Cambiar_contraseña.html";

    } catch (error) {
        console.error(error);
        alert("Error de conexión con el servidor");
    }
});