import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';


// Referencias a elementos
const inputTexto = document.getElementById("texto");
const btnVerificar = document.getElementById("btnVerificar");

// Evento al hacer clic
btnVerificar.addEventListener("click", () => {
  const texto = inputTexto.value.trim();

  if (texto === "") {
    alert("Por favor, ingresa una palabra o frase.");
    return;
  }

  // Normalizar texto: quitar espacios y signos, pasar a minúsculas
  const textoLimpio = texto.toLowerCase().replace(/[^a-záéíóúüñ]/g, "");
  const textoReverso = textoLimpio.split("").reverse().join("");

  // Verificar si es palíndromo
  if (textoLimpio === textoReverso) {
    alert("Es un palíndromo");
  } else {
    alert("No es un palíndromo, intenta de nuevo");
  }
});
