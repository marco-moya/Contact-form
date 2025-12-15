const d = document,
  $form = d.getElementById("form-contact");

const expression = {
	firstName: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,}$/,
	lastName: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,}$/,
	email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
	message: /^.{10,}$/,
}

const messages = {
  firstName: "This field is required",
  lastName: "This field is required", 
  email: "Please enter a valid email address",
  queryType: "Please select a query type",
  message: "This field is required",
  consent: "To submit this form, please consent to being contacted"
};

const showError = (fieldName, message) => {
  const errorElement = d.querySelector(`#group_${fieldName} .contact-form__error`) || 
                      d.querySelector(`[name="${fieldName}"]`).closest('.contact-form__group').querySelector('.contact-form__error');
  if (errorElement) {
    errorElement.innerText = message;
    errorElement.classList.add("error-message");
  }
}

const hideError = (fieldName) => {
  const errorElement = d.querySelector(`#group_${fieldName} .contact-form__error`) || 
                      d.querySelector(`[name="${fieldName}"]`).closest('.contact-form__group').querySelector('.contact-form__error');
  if (errorElement) {
    errorElement.classList.remove("error-message");
    errorElement.innerText = "";
  }
}

const addErrorStyles = (input) => {
  input.classList.add("contact-form__input-error");
}

const removeErrorStyles = (input) => {
  input.classList.remove("contact-form__input-error");
}

const validateTextField = (fieldName, value) => {
  const regex = expression[fieldName];
  const isEmpty = value.trim() === "";
  
  if (isEmpty) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else if (regex && !regex.test(value)) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else {
    hideError(fieldName);
    return true;
  }
}

const validateRadioField = (fieldName) => {
  const radioButtons = d.querySelectorAll(`[name="${fieldName}"]`);
  const isChecked = Array.from(radioButtons).some(radio => radio.checked);
  
  if (!isChecked) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else {
    hideError(fieldName);
    return true;
  }
}

const validateCheckboxField = (fieldName) => {
  const checkbox = d.querySelector(`[name="${fieldName}"]`);
  
  if (!checkbox.checked) {
    showError(fieldName, messages[fieldName]);
    return false;
  } else {
    hideError(fieldName);
    return true;
  }
}

const validateForm = () => {
  let isValid = true;

  // Validar campos de texto
  const firstNameInput = d.querySelector('[name="firstName"]');
  const lastNameInput = d.querySelector('[name="lastName"]');
  const emailInput = d.querySelector('[name="email"]');
  const messageInput = d.querySelector('[name="message"]');

  if (!validateTextField('firstName', firstNameInput.value)) {
    addErrorStyles(firstNameInput);
    isValid = false;
  } else {
    removeErrorStyles(firstNameInput);
  }

  if (!validateTextField('lastName', lastNameInput.value)) {
    addErrorStyles(lastNameInput);
    isValid = false;
  } else {
    removeErrorStyles(lastNameInput);
  }

  if (!validateTextField('email', emailInput.value)) {
    addErrorStyles(emailInput);
    isValid = false;
  } else {
    removeErrorStyles(emailInput);
  }

  if (!validateTextField('message', messageInput.value)) {
    addErrorStyles(messageInput);
    isValid = false;
  } else {
    removeErrorStyles(messageInput);
  }

  // Validar radio buttons
  if (!validateRadioField('queryType')) {
    isValid = false;
  }

  // Validar checkbox
  if (!validateCheckboxField('consent')) {
    isValid = false;
  }

  return isValid;
}

// Función para mostrar el mensaje de éxito
const showSuccessMessage = () => {
  const successDiv = d.querySelector('.contact-form__success');
  successDiv.classList.add('show-success-message');
  successDiv.focus();
  
  // Ocultar el mensaje después de 5 segundos
  setTimeout(() => {
    successDiv.classList.remove('show-success-message');
  }, 5000);
}

// Event listener para el formulario
$form.addEventListener("submit", e => {
  e.preventDefault();

  if (validateForm()) {
    console.log("Formulario completado correctamente");
    showSuccessMessage();
    
    // Resetear formulario
    $form.reset();
    
    // Limpiar todos los estilos de error
    const allInputs = $form.querySelectorAll('input, textarea');
    allInputs.forEach(input => {
      removeErrorStyles(input);
    });
    
    // Limpiar todos los mensajes de error
    const errorMessages = $form.querySelectorAll('.contact-form__error');
    errorMessages.forEach(error => {
      error.classList.remove('error-message');
      error.innerText = '';
    });
    
  } else {
    console.log("Formulario no completado - hay errores");
  }
})

// Validación en tiempo real
$form.addEventListener('input', (e) => {
  const fieldName = e.target.name;
  const fieldValue = e.target.value;
  
  if (fieldName === 'firstName' || fieldName === 'lastName' || fieldName === 'email' || fieldName === 'message') {
    if (validateTextField(fieldName, fieldValue)) {
      removeErrorStyles(e.target);
    } else {
      addErrorStyles(e.target);
    }
  }
});

$form.addEventListener('change', (e) => {
  const fieldName = e.target.name;
  
  if (fieldName === 'queryType') {
    validateRadioField(fieldName);
  } else if (fieldName === 'consent') {
    validateCheckboxField(fieldName);
  }
});
