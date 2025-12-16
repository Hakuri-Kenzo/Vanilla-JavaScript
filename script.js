const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  // Get input values
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  clearErrors();

  // Name validation
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    valid = false;
  }

  // Email validation
  if (!validateEmail(email.value)) {
    showError(email, "Enter a valid email");
    valid = false;
  }

  // Subject validation
  if (subject.value.trim() === "") {
    showError(subject, "Subject is required");
    valid = false;
  }

  // Message validation
  if (message.value.trim().length < 10) {
    showError(message, "Message must be at least 10 characters");
    valid = false;
  }

  // If valid
  if (valid) {
    successMsg.textContent = "Message sent successfully!";
    form.reset();

    // remove success message after 3 seconds
    setTimeout(() => {
      successMsg.textContent = "";
    }, 3000);
  }
});

// Input validation live (input event)
document.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    clearError(field);
  });
});


// Utility Functions
function showError(input, message) {
  const parent = input.parentElement;
  parent.querySelector("small").textContent = message;
  input.style.borderColor = "red";
}

function clearError(input) {
  const parent = input.parentElement;
  parent.querySelector("small").textContent = "";
  input.style.borderColor = "#aaa";
}

function clearErrors() {
  document.querySelectorAll("small").forEach((el) => (el.textContent = ""));
  document.querySelectorAll("input, textarea").forEach((el) => {
    el.style.borderColor = "#aaa";
  });
}

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}
