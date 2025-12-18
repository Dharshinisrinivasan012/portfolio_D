function signInWithGoogle(event) {
    event.preventDefault();
    alert("Logged in successfully!");
    window.location.href = "index.html"; // Redirect to home page
}

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(0, 0, 0, 0.9)";
    } else {
        navbar.style.background = "rgba(0, 0, 0, 0.8)";
    }
});

