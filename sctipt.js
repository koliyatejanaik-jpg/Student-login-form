
// Registration Function
function register() {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    // Save to localStorage
    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentPassword", password);

    alert("Registration Successful!");

    window.location.href = "index.html";
}

// Login Function
function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("studentEmail");
    let storedPassword = localStorage.getItem("studentPassword");

    if (email === storedEmail && password === storedPassword) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password");
    }
}

// Logout
function logout() {
    alert("Logged out successfully!");
    window.location.href = "index.html";
}