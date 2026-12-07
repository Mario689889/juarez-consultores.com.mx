// Pasamos 'event' como argumento para que el navegador sepa qué se presionó
function mostrarDiv(event) {
  const botonPresionado = event.target;
  const infoOculta = botonPresionado.nextElementSibling;

  if (infoOculta.style.display === "block") {
    infoOculta.style.display = "none";
  } else {
    infoOculta.style.display = "block";
  }
}

// Listener para controlar el envío del formulario mediante EmailJS
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("miFormulario");
  const botonSubmit = document.getElementById("miBoton");

  if (formulario && botonSubmit) {
    formulario.addEventListener("submit", function(event) {
      event.preventDefault(); // Evita que la página se refresque
      
      // Cambiamos temporalmente el texto mientras se envía
      botonSubmit.textContent = "Enviando...";
      botonSubmit.disabled = true;

      // ENVIAR CON EMAILJS
      // REEMPLAZA 'TU_SERVICE_ID' y 'TU_TEMPLATE_ID' con los valores de tu panel de EmailJS
      emailjs.sendForm('service_kck7rkl', 'template_ewjxmhj', this)
        .then(() => {
            botonSubmit.textContent = "¡Datos enviados con éxito!";
            formulario.reset(); // Limpia los campos del formulario
            window.alert("Gracias por enviar sus opiniones, nos contactaremos lo antes posible");
            botonSubmit.disabled = false;
        })
        .catch((error) => {
            console.error("Error:", error);
            botonSubmit.textContent = "Error de conexión";
            botonSubmit.disabled = false;
        });
    });
  } 
});
