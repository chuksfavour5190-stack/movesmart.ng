const from = document.getElementById("from");
const to = document.getElementById("to");
const date = document.getElementById("date");
const passengers = document.getElementById("passengers");
const error = document.getElementById("search-error");

const params = new URLSearchParams(window.location.search);

date.min = new Date().toISOString().split("T")[0];

from.value = params.get("from") || "";
to.value = params.get("to") || "";
date.value = params.get("date") || "";
passengers.value = params.get("passengers") || 1;

document.getElementById("increase").addEventListener("click", () => {
    passengers.stepUp();
});

document.getElementById("decrease").addEventListener("click", () => {
    passengers.stepDown();
});

document.getElementById("search-form").addEventListener("submit", (event) => {
    error.textContent = "";

    if (from.value === to.value) {
        event.preventDefault();
        error.textContent = "Please select different states.";
    }
});
const splash = document.getElementById("splash-screen");

if (splash && window.innerWidth <= 600 && !sessionStorage.getItem("splashShown")) {
    sessionStorage.setItem("splashShown", "true");
    splash.hidden = false;

    setTimeout(() => {
        splash.classList.add("fade-out");

        setTimeout(() => {
            splash.hidden = true;
        }, 300);
    }, 1000);
}
