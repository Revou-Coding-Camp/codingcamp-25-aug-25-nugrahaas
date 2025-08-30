// DOM elements
const form = document.getElementById("contactForm");
const infoBox = document.getElementById("infoBox");

// Error elements
const errors = {
  name: document.getElementById("nameError"),
  email: document.getElementById("emailError"),
  phone: document.getElementById("phoneError"),
  message: document.getElementById("messageError"),
};

// Validation functions
function validateName(name) {
  return name.trim().length > 0;
}
function validateEmail(email) {
  // Simple email regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
function validatePhone(phone) {
  // Allow digits, +, -, spaces, length 7-15
  return /^\+?[0-9\s-]{7,15}$/.test(phone.trim());
}
function validateMessage(msg) {
  return msg.trim().length > 0;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get trimmed values
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  // Validate inputs, show/hide errors
  let valid = true;

  if (!validateName(name)) {
    errors.name.classList.remove("hidden");
    valid = false;
  } else {
    errors.name.classList.add("hidden");
  }

  if (!validateEmail(email)) {
    errors.email.classList.remove("hidden");
    valid = false;
  } else {
    errors.email.classList.add("hidden");
  }

  if (!validatePhone(phone)) {
    errors.phone.classList.remove("hidden");
    valid = false;
  } else {
    errors.phone.classList.add("hidden");
  }

  if (!validateMessage(message)) {
    errors.message.classList.remove("hidden");
    valid = false;
  } else {
    errors.message.classList.add("hidden");
  }

  if (!valid) {
    return;
  }

  // Prepare info text with current timestamp in ISO format local
  const now = new Date();
  const formattedDate = now.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "long",
    hour12: false,
    timeZone: "Asia/Jakarta",
  });

  const info = 
`Current time: ${formattedDate}
Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}`;

  infoBox.textContent = info;

  // Optionally Clear form after submission
  form.reset();
  // Focus back on name field for ease of use
  form.name.focus();
});
