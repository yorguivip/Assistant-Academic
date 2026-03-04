// Mostrar / ocultar contraseña
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', () => {
        const input = icon.previousElementSibling;
        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }
    });
});

// Enviar nueva contraseña al backend
document.getElementById('passwordForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;

    if (newPass !== confirmPass) {
        alert("Las contraseñas no coinciden");
        return;
    }

    const idUsuario = localStorage.getItem("id_usuario_recuperacion");

    if (!idUsuario) {
        alert("Sesión de recuperación inválida");
        window.location.href = "Forgot_password.html";
        return;
    }

    try {
            const response = await fetch(`http://firts-project.test/api/usuarios/${idUsuario}/reset-password`, {            
    method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                password: newPass
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("Contraseña actualizada correctamente");

        // Limpiar recuperación
        localStorage.removeItem("id_usuario_recuperacion");

        // Redirigir al login
        window.location.href = "Login.html";

    } catch (error) {
        console.error(error);
        alert("Error de conexión con el servidor");
    }

    

    
});

document.querySelector(".btn-cancel").addEventListener("click", () => {
    window.location.href = "Login.html";
});