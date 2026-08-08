document.addEventListener("DOMContentLoaded", function() {
    const botonConoceMas = document.querySelector(".hero button");
    const seccionInformacion = document.querySelector(".informacion");

    if (botonConoceMas && seccionInformacion) {
        botonConoceMas.addEventListener("click", function() {
            // Desplazamiento suave (smooth scroll) hacia la sección de info
            seccionInformacion.scrollIntoView({ 
                behavior: "smooth" 
            });
        });
    }
});

window.addEventListener("scroll", function() {
    const nav = document.querySelector("header");
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.3)";
        nav.style.transition = "box-shadow 0.3s ease";
    } else {
        nav.style.boxShadow = "none";
    }
});

document.addEventListener("DOMContentLoaded", function() {
    // 1. Desplazamiento suave para el botón "Conoce más"
    const botonConoceMas = document.querySelector(".hero button");
    const seccionInformacion = document.querySelector(".informacion");

    if (botonConoceMas && seccionInformacion) {
        botonConoceMas.addEventListener("click", function() {
            seccionInformacion.scrollIntoView({ behavior: "smooth" });
        });
    }

    // 2. Animación de aparición (Fade In) al hacer scroll
    // Seleccionamos las tarjetas y secciones que queremos animar
    const elementosAnimados = document.querySelectorAll(".tarjetas, .informacion h2, .informacion p");

    // Les agregamos la clase "oculto" por defecto desde JS
    elementosAnimados.forEach(function(el) {
        el.classList.add("oculto");
    });

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Deja de observar una vez que ya apareció
            }
        });
    }, {
        threshold: 0.15 // Se activa cuando el 15% del elemento es visible
    });

    elementosAnimados.forEach(function(el) {
        observer.observe(el);
    });
});