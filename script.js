const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const navLinks = document.getElementById("navLinks")
function showLogin() {
    loginForm.classList.add("active")
    signupForm.classList.remove("active")
}

function showSignup() {
    signupForm.classList.add("active")
    loginForm.classList.remove("active")
}

function toggleMenu() {
    navLinks.classList.toggle("active")
}