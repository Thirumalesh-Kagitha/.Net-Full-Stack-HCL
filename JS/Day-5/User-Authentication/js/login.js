const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#message");

// PROPERTY-WAY event handler: mouse event.
const loginButton = document.querySelector(".primary-btn");
loginButton.onmouseenter = function () {
  loginButton.style.backgroundColor = "#2444b5";
};
loginButton.onmouseleave = function () {
  loginButton.style.backgroundColor = "";
};

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
}

// ATTRIBUTE-WAY event handler: inline keyboard event.
function clearLoginMessage() {
  message.textContent = "";
  message.className = "message";
}

// EVENT LISTENER WAY: form submit event.
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showMessage("Please enter both username and password.", "error");
    return;
  }

  // Retrieve registration details from Local Storage.
  const savedUserText = localStorage.getItem("registeredUser");

  if (!savedUserText) {
    showMessage("No registered account found. Please register first.", "error");
    return;
  }

  const savedUser = JSON.parse(savedUserText);

  if (
    username.toLowerCase() === savedUser.username.toLowerCase() &&
    password === savedUser.password
  ) {
    // Store the logged-in user in Session Storage.
    sessionStorage.setItem("loggedInUser", JSON.stringify({
      username: savedUser.username
    }));

    showMessage("Login successful! Opening home page...", "success");

    setTimeout(function () {
      window.location.href = "home.html";
    }, 600);
  } else {
    showMessage("Invalid username or password.", "error");
  }
});

// Example keyboard event using the ATTRIBUTE WAY in login.html:
// onkeyup="clearLoginMessage()"
