
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    // Temporary frontend demo credentials
    if (username === "admin" && password === "admin123") {

        sessionStorage.setItem("adminLoggedIn", "true");

        message.style.color = "green";
        message.textContent = "Login Successful!";

        setTimeout(function() {
            window.location.href = "dashboard.html";
        }, 700);

    } else {
        message.style.color = "red";
        message.textContent = "Invalid Username or Password!";
    }
});
