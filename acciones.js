alert("Bienvenido a mi pagina web de viajes");

let empresa = "Mundo Viajero";
let telefono = "565-400-1182";
let servicios = 3;

console.log(empresa);
console.log(telefono);
console.log(servicios);

const button = document.querySelector("#btnMensaje");

button.addEventListener("click", function() {

    alert("Gracias por visitar Mundo Viajero. ¡Explora el mundo con nosotros!");

});
    
    
const titulo = document.querySelector("#titulo");
const btnCambiar = document.querySelector("#btnCambiar");
btnCambiar.addEventListener("click", function() {
    titulo.textContent = "Contacto: 565-400-1182";

});

const formulario = document.querySelector("#formulario");
const nombre = document.querySelector("#nombre");
const mensajes = document.querySelector("#mensajes");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); 
    mensajes.textContent =
    "Hola " + nombre.value + ", gracias por tu mensaje. Nos pondremos en contacto contigo pronto.";
});