document.getElementById("contactForm").addEventListener("submit", function(e) {
    const email = document.getElementById("email").value;
    const error = document.getElementById("error");

    if (!email.includes("@")) {
        e.preventDefault();
        error.textContent = "Введите корректный email!";
    }
});
