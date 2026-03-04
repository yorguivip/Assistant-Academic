// // Redirige al crear cuenta
// document.getElementById("createAccount").addEventListener("click", () => {
//   window.location.href = "account.html";
// });

// // Al hacer clic en "¿Olvidaste tu contraseña?"
// document.getElementById("forgot-password").addEventListener("click", () => {
//   window.location.href = "Forgot_password.html";
// });

// // Redirige al dashboard
// document.getElementById("loginForm").addEventListener("submit", (e) => {
//   e.preventDefault();
//   window.location.href = "Dashboard.html";
// }); 


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  if (!form) {
    console.error("No se encontró el formulario loginForm");
    return;
  }

  form.addEventListener("submit", login);
});

async function login(event) {
  event.preventDefault();
  console.log("Formulario enviado");

  const usuarioInput = document.getElementById("usuario");
  const contraseñaInput = document.getElementById("contraseña");

  if (!usuarioInput || !contraseñaInput) {
    console.error("No se encontraron los inputs");
    return;
  }

  const usuario = usuarioInput.value;
  const contrasena = contraseñaInput.value;

  try {
    const data = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify({
    correo: usuario,
    contraseña: contrasena
})
    });

    console.log("Login OK", data);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("id_usuario", data.user.id_usuario);

    // 👉 REDIRECCIÓN AL DASHBOARD
    window.location.href = "Dashboard.html";

  } catch (error) {
    console.error("Error login:", error);
    alert("Usuario o contraseña incorrectos");
  }
}

document.querySelector(".btn-create").addEventListener("click", () => {
    window.location.href = "Account.html";
});



// const login = async (data) => {
//     try {
//         const response = await fetch('http://firts-project.test/api/login', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Accept': 'application/json',
//                 // No pongas 'Authorization' aquí si no es necesario para login
//             },
//             body: JSON.stringify(data)
//         });
        
//         const result = await response.json();
//         return result;
//     } catch (error) {
//         console.error('Error login:', error);
//     }
// };