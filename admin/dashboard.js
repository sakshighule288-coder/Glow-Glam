
// Check Admin Login
if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    window.location.replace("login.html");
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function() {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.replace("login.html");
});
