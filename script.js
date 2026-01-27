// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        // Obtener valores
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;

        // Validación simple
        if (nombre === "" || email === "" || mensaje === "") {
            status.innerText = "⚠️ Por favor, completa todos los campos.";
            status.style.color = "red";
        } else {
            // Aquí simulamos un envío exitoso
            status.innerText = "¡Gracias, " + nombre + "! Tu mensaje ha sido enviado.";
            status.style.color = "green";
            form.reset(); // Limpia el formulario
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // <--- ESTO es lo que evita que la URL cambie

        const nombre = document.getElementById('nombre').value;

        if (nombre.trim() === "") {
            status.innerHTML = "❌ Por favor escribe tu nombre";
            status.style.color = "red";
        } else {
            status.innerHTML = `✅ ¡Gracias ${nombre}! Tu mensaje ha sido enviado con éxito.`;
            status.style.color = "green";
            form.reset(); 
        }
    });
});