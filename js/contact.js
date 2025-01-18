// Inicializa EmailJS con tu User ID
(function() {
  emailjs.init('K0hCG9Uwo5RCeKAyX');  // Reemplaza 'YOUR_USER_ID' con tu User ID de EmailJS
})();

// Función principal para manejar el envío del formulario
document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevenir el comportamiento por defecto del formulario

  // Validar los campos del formulario
  const { isValid, errors, formData } = validateForm();
  if (!isValid) {
    showErrors(errors); // Mostrar los errores si los hay
    return;
  }

  // Si es válido, enviar el correo
  sendEmail(formData);
});

// Función para validar los campos del formulario
function validateForm() {
  const name = document.getElementById('name').value.trim();
  const telephone = document.getElementById('telephone').value.trim();
  const email = document.getElementById('email').value.trim();
  const comments = document.getElementById('comments').value.trim();

  const errors = [];
  if (!name) errors.push('El camp "Nom" és obligatori.');
  if (!telephone) {
    errors.push('El camp "Telèfon" és obligatori.');
  } else if (!/^\d{9}$/.test(telephone)) {
    errors.push('El número de telèfon ha de tenir 9 dígits.');
  }
  if (!email) {
    errors.push('El camp "Correu electrònic" és obligatori.');
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    errors.push('El correu electrònic no és vàlid.');
  }
  if (!comments) errors.push('El camp "Comentaris" és obligatori.');

  return {
    isValid: errors.length === 0,
    errors,
    formData: { name, telephone, email, message: comments }
  };
}

// Función para mostrar los errores debajo del botón de enviar
function showErrors(errors) {
  const errorContainer = document.getElementById('form-errors');
  if (errors.length > 0) {
    errorContainer.innerHTML = errors.map(error => `<p>${error}</p>`).join('');
  } else {
    errorContainer.innerHTML = ''; // Limpiar errores si no hay
  }
}

// Función para enviar el correo con EmailJS
function sendEmail(formData) {
  emailjs.send('service_la_bertolina', 'la_bertolina_template', formData)
    .then(function(response) {
      console.log('Correo enviado con éxito!', response.status, response.text);

      // Mostrar mensaje de éxito
      const successMessage = '<p style="color: green;">Missatge enviat correctament!</p>';
      document.getElementById('form-errors').innerHTML = successMessage;

      document.getElementById('contact-form').reset(); // Limpiar el formulario
    })
    .catch(function(error) {
      console.error('Error al enviar el correu:', error);

      // Mostrar mensaje de error
      const errorMessage = '<p style="color: rgb(212, 68, 28);">S\'ha produït un error en enviar el missatge. Intenta-ho de nou.</p>';
      document.getElementById('form-errors').innerHTML = errorMessage;
    });
}
