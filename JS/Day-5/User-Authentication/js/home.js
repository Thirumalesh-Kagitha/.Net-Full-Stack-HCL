// Check the login session before showing the home page.
const sessionText = sessionStorage.getItem("loggedInUser");

if (!sessionText) {
  window.location.replace("login.html");
} else {
  const sessionUser = JSON.parse(sessionText);
  const savedUserText = localStorage.getItem("registeredUser");

  if (!savedUserText) {
    sessionStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
  } else {
    const savedUser = JSON.parse(savedUserText);

    // Confirm the session belongs to the currently registered account.
    if (sessionUser.username !== savedUser.username) {
      sessionStorage.removeItem("loggedInUser");
      window.location.replace("login.html");
    } else {
      // DOM selection and textContent update.
      document.querySelector("#welcomeMessage").textContent =
        "Welcome, " + savedUser.fullName + "!";

      document.querySelector("#fullName").textContent = savedUser.fullName;
      document.querySelector("#username").textContent = savedUser.username;
      document.querySelector("#email").textContent = savedUser.email;
    }
  }
}

// EVENT LISTENER WAY: click event.
document.querySelector("#logoutButton").addEventListener("click", function () {
  // Remove only the login session; keep registration details in Local Storage.
  sessionStorage.removeItem("loggedInUser");
  window.location.replace("login.html");
});

// Session storage practice:
// sessionStorage.getItem("loggedInUser") reads the current login session.
// sessionStorage.removeItem("loggedInUser") removes the login session (used above).
// sessionStorage.clear() removes ALL session storage keys for this tab.
// Do not use clear() for normal logout if the tab stores other session data.
