const form = document.getElementById("signup-form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const message = document.getElementById("signup-message");

document.getElementById("signup-btn").disabled = false;

form.addEventListener("submit", (event) => {
    event.preventDefault();

    document.querySelectorAll('input[type="password"]').forEach(input => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "password-toggle";
    button.textContent = "👁";
    button.setAttribute("aria-label", "Show password");

    input.after(button);

    button.addEventListener("click", () => {
        const hidden = input.type === "password";

        input.type = hidden ? "text" : "password";
        button.setAttribute("aria-label",
            hidden ? "Hide password" : "Show password");
    });
});

    if (password.value !== confirmPassword.value) {
        message.textContent = "Passwords do not match.";
        return;
    }

    sessionStorage.setItem("demoSignedIn", "true");

    const pendingCheckout = sessionStorage.getItem("pendingCheckout");

    if (pendingCheckout) {
        window.location.href = `checkout.html?${pendingCheckout}`;
    } else {
        window.location.href = "../index.html";
    }
});