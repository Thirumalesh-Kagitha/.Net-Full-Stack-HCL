const registerForm = document.querySelector("#registerForm");
const fullNameInput = document.querySelector("#fullName");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");
const message = document.querySelector("#message");
const passwordHint = document.querySelector("#passwordHint");
const removeAccountBtn = document.querySelector("#removeAccountBtn");

// ATTRIBUTE-WAY event handler: called by onmouseenter/onmouseleave in register.html.
function showTitleHint() {
  document.querySelector("#titleHint").textContent =
    "Fill in each field, then select Register.";
}

function hideTitleHint() {
  document.querySelector("#titleHint").textContent =
    "Register to get started.";
}

// PROPERTY-WAY event handler: keyboard event.
usernameInput.onkeyup = function () {
  usernameInput.value = usernameInput.value.replace(/\s/g, "");
};

// PROPERTY-WAY event handler: update hint and style as the user types.
passwordInput.onchange = function () {
  if (passwordInput.value.length >= 6) {
    passwordHint.textContent = "Password length looks good.";
    passwordHint.style.color = "green"; // Dynamic CSS change
  } else {
    passwordHint.textContent = "Use at least 6 characters.";
    passwordHint.style.color = "#c0392b";
  }
};

function showMessage(text, type) {
  message.textContent = text; // textContent changes text safely.
  message.className = "message " + type;
}

function markInvalid(input, invalid) {
  input.classList.toggle("invalid", invalid); // Dynamic CSS class change
}

function removeOldError() {
  const oldError = document.querySelector("#fieldError");
  if (oldError) oldError.remove(); // Remove an HTML element
}

// EVENT LISTENER WAY: form submit event.
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  removeOldError();

  const fullName = fullNameInput.value.trim();
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const invalidFields = [
    [fullNameInput, !fullName],
    [usernameInput, !username],
    [emailInput, !email || !emailPattern.test(email)],
    [passwordInput, password.length < 6],
    [confirmPasswordInput, !confirmPassword || password !== confirmPassword]
  ];

  invalidFields.forEach(([input, invalid]) => markInvalid(input, invalid));

  if (invalidFields.some(([, invalid]) => invalid)) {
    showMessage("Please complete all fields correctly. Password must be at least 6 characters and both passwords must match.", "error");

    // Demonstrates createElement() and appendChild().
    const errorNote = document.createElement("p");
    errorNote.id = "fieldError";
    errorNote.className = "small-hint";
    errorNote.textContent = "Check the fields highlighted above.";
    registerForm.appendChild(errorNote);
    return;
  }

  const existingUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (existingUser && existingUser.username.toLowerCase() === username.toLowerCase()) {
    showMessage("This username is already registered. Please choose another username.", "error");
    markInvalid(usernameInput, true);
    return;
  }

  const user = {
    fullName: fullName,
    username: username,
    email: email,
    password: password
  };

  // Store registration details in Local Storage.
  localStorage.setItem("registeredUser", JSON.stringify(user));

  showMessage("Registration successful! Redirecting to login...", "success");

  // innerHTML example: used here to add a small success icon.
  message.innerHTML = "&#10003; " + "Registration successful! Redirecting to login...";

  registerForm.reset();
  setTimeout(function () {
    window.location.href = "login.html";
  }, 900);
});

// EVENT LISTENER WAY: click event.
removeAccountBtn.addEventListener("click", function () {
  localStorage.removeItem("registeredUser");
  showMessage("Saved demo account removed.", "success");
});

// Storage method examples for practice:
// localStorage.getItem("registeredUser") reads the saved registration.
// localStorage.removeItem("registeredUser") removes that one key (used above).
// localStorage.clear() removes EVERY key for this website; use only when you
// intentionally want to erase all local data, not during normal logout.
