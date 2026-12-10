const form = document.getElementById("signin-form");

document.getElementById("signin-btn").disabled = false;

form.addEventListener("submit", (event) => {
    event.preventDefault();

    sessionStorage.setItem("demoSignedIn", "true");

    const pendingCheckout = sessionStorage.getItem("pendingCheckout");

    if (pendingCheckout) {
        window.location.href = `checkout.html?${pendingCheckout}`;
    } else {
        window.location.href = "../index.html";
    }
});