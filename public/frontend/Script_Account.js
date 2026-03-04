const form = document.getElementById('registerForm');
const successMessage = document.getElementById('successMessage');
const iniciarSesion = document.getElementById('iniciarSesion');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const pass = document.getElementById('contrasena').value;
    const confirm = document.getElementById('confirmar').value;

    if (pass !== confirm) {
        alert('Las contraseñas no coinciden.');
        return;
    }

    try {
        const data = await apiFetch("/register", {
            method: "POST",
            body: JSON.stringify({
                nombre: nombre,
                correo: correo,
                contraseña: pass
            })
        });

        console.log("Registro OK", data);

        successMessage.classList.add('show');

        setTimeout(() => {
            window.location.href = 'Login.html';
        }, 2000);

    } catch (error) {
        console.error("Error registro:", error);
        alert("Error al crear la cuenta");
    }
});

iniciarSesion.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'Login.html';
});

