// Validación de PIN
function validarPin(pin) {
  const pinRegex = /^\d{6}$/;
  return pinRegex.test(pin);
}

// Manejo del formulario de login
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  if(form){
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      const pin = document.getElementById('pin').value;
      if(validarPin(pin) && pin === '123456') {
        window.location.href = 'dni-digital.html';
      } else {
        alert('PIN incorrecto. Debe tener 6 dígitos.');
      }
    });
  }
});
