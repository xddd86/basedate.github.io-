// script.js (versión mejorada)
// -------------------------
document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    const btnSingIn = document.getElementById("btn-sign-in");
    const btnSingUp = document.getElementById("btn-sign-up");
  
    // Botones de animación
    if (btnSingIn) btnSingIn.addEventListener("click", () => container.classList.remove("toggle"));
    if (btnSingUp) btnSingUp.addEventListener("click", () => container.classList.add("toggle"));
  
    // Formularios
    const formLogin = document.querySelector(".sign-in");
    const formRegister = document.querySelector(".sign-up");
  
    // Credenciales válidas (único usuario)
    const VALID_NAME = "proyect";
    const VALID_EMAIL = "proyect2025@gmail.com";
    const VALID_PASSWORD = "proyect2025";
  
    // 🔑 Manejo de Login
    if (formLogin) {
      formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
  
        const emailOrUser = (formLogin.querySelector("input[placeholder='Email']")?.value || "").trim();
        const password = (formLogin.querySelector("input[placeholder='Password']")?.value || "").trim();
  
        if (emailOrUser === "" || password === "") {
          alert("Por favor, complete todos los campos antes de iniciar sesión.");
          return;
        }
  
        // ✅ Acepta correo O usuario
        if ((emailOrUser === VALID_EMAIL || emailOrUser === VALID_NAME) && password === VALID_PASSWORD) {
          window.location.href = "estudiante.html"; // login correcto
        } else {
          alert("⚠️ Usuario/Email o contraseña incorrectos. Revise bien e intente nuevamente.");
        }
      });
    }
  
    // 📝 Manejo de Registro
    if (formRegister) {
      formRegister.addEventListener("submit", (e) => {
        e.preventDefault();
  
        const nombre = (formRegister.querySelector("input[placeholder='Nombre']")?.value || "").trim();
        const email = (formRegister.querySelector("input[placeholder='Email']")?.value || "").trim();
        const password = (formRegister.querySelector("input[placeholder='Password']")?.value || "").trim();
  
        if (nombre === "" || email === "" || password === "") {
          alert("Por favor, complete todos los campos antes de registrarse.");
          return;
        }
  
        if (nombre === VALID_NAME && email === VALID_EMAIL && password === VALID_PASSWORD) {
          // Opcional: guardar en localStorage
          const usuario = { nombre, email };
          localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));
  
          window.location.href = "codigo.html"; // registro correcto
        } else {
          alert("❌ Los datos no coinciden con el usuario válido. Revise y vuelva a intentar.");
        }
      });
    }
  });
  