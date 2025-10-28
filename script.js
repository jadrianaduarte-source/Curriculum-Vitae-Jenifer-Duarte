// Mostrar/Ocultar descripción
document.querySelector(".btn-ver-mas").addEventListener("click", function() {
    const descripcion = document.querySelector(".descripcion-larga");
    if (descripcion.classList.contains("oculto")) {
        descripcion.classList.remove("oculto");
        this.textContent = "Ver menos";
    } else {
        descripcion.classList.add("oculto");
        this.textContent = "Ver más";
    }
});

// Validar formulario y mostrar mensaje
document.getElementById("formContacto").addEventListener("submit", function(e) {
    e.preventDefault(); // evita recargar la página

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const mensajeExito = document.getElementById("mensajeExito");

    if (nombre && email && mensaje) {
        mensajeExito.classList.remove("oculto");
        this.reset(); // limpia los campos
    }
});