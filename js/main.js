// Expresiones regulares
const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;
const regexURL = /^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})(\/\S*)?$/i;
const regexPassword = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;

document.querySelector("#formValidacion").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const url = document.querySelector("#url").value.trim();
    const password = document.querySelector("#password").value.trim();

    if (!regexEmail.test(email)) {
        return Swal.fire("Error", "Correo electrónico inválido", "error");
    }

    if (!regexURL.test(url)) {
        return Swal.fire("Error", "URL inválida", "error");
    }
        
    if (!regexPassword.test(password)) {
        return Swal.fire("Error", "La contraseña debe tener mínimo 8 caracteres, al menos 1 número y 1 mayúscula", "error");
    }

    Swal.fire("Éxito", "¡Todos los datos son válidos!", "success");
});

// Contador de días, horas, minutos y segundos para Navidad
function actualizarContador() {
    const hoy = new Date();
    const year = hoy.getFullYear();
    let navidad = new Date(year, 11, 25, 0, 0, 0); // 25 diciembre a medianoche

    if (hoy > navidad) {
        // Si ya pasó la navidad de este año, usamos la del siguiente
        navidad = new Date(year + 1, 11, 25, 0, 0, 0);
    }

    const diff = navidad - hoy;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diff % (1000 * 60)) / 1000);

    document.querySelector("#tiempo").textContent = `${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos`;
}

actualizarContador();
setInterval(actualizarContador, 1000); // actualizar cada segundo