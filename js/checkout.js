const params = new URLSearchParams(window.location.search);

const from = params.get("from") || "Abuja";
const to = params.get("to") || "Kaduna";
const date = params.get("date") || "2026-11-24";
const time = params.get("time") || "07:00 AM";
const duration = params.get("duration") || "2h 45m";
const type = params.get("type") || "executive";
const passengers = Number(params.get("passengers")) || 1;
const seats = params.get("selectedSeats") || "03";
const fare = Number(params.get("fare")) || 12500;
const fee = Number(params.get("fee")) || 300;
const total = fare + fee;

const payBtn = document.getElementById("pay-btn");
const countdown = document.getElementById("countdown");
const message = document.getElementById("checkout-message");

document.getElementById("route").textContent = `${from} → ${to}`;
document.getElementById("trip-date").textContent = `${date} • ${time}`;
document.getElementById("passenger-count").textContent = `${passengers} passenger(s)`;
document.getElementById("selected-seats").textContent = `Seat(s): ${seats}`;
document.getElementById("ticket-fare").textContent = `₦${fare.toLocaleString()}`;
document.getElementById("service-fee").textContent = `₦${fee}`;
document.getElementById("total-price").textContent = `₦${total.toLocaleString()}`;

payBtn.textContent = `Pay ₦${total.toLocaleString()}`;

for (let i = 2; i <= passengers; i++) {
    const field = document.createElement("div");
    field.className = "field";

    field.innerHTML = `
        <label for="passenger-${i}">Passenger ${i} full name</label>
        <input type="text" id="passenger-${i}" placeholder="Enter full name" required>
    `;

    document.getElementById("passenger-details").appendChild(field);
}

const timerKey = "seatHold-" + params.toString();

const deadline = Number(sessionStorage.getItem(timerKey)) || Date.now() + 600000;

sessionStorage.setItem(timerKey, deadline);

function updateCountdown() {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    countdown.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;

    if (remaining <= 60) {
        document.querySelector(".seat-hold").classList.add("expired");
    }

    if (remaining === 0) {
        clearInterval(timer);
        payBtn.disabled = true;
        message.textContent = "Seat reservation expired. Please select your seats again.";
    }
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();

function calculateArrival() {
    const departure = new Date(`${date} ${time}`);
    const hours = Number(duration.split("h")[0]);
    const minutes = parseInt(duration.split("h")[1]) || 0;

    departure.setMinutes(departure.getMinutes() + hours * 60 + minutes);

    return departure.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

document.getElementById("checkout-form").addEventListener("submit", event => {
    event.preventDefault();

    if (Date.now() >= deadline) {
        updateCountdown();
        return;
    }

    const names = [];

    document.querySelectorAll("#passenger-details input[type='text']").forEach(input => {
        names.push(input.value.trim());
    });

    if (names.includes("")) {
        message.textContent = "Please enter all passenger names.";
        return;
    }

    const booking = {
        reference: "MS-" + Date.now().toString().slice(-8),
        from,
        to,
        date,
        departure: time,
        arrival: calculateArrival(),
        name: names.join(", "),
        seats,
        passengers,
        type: type === "executive" ? "Executive" : "Standard",
        total
    };

    sessionStorage.setItem("booking", JSON.stringify(booking));

    clearInterval(timer);

    window.location.href = "booking-confirmation.html";
});