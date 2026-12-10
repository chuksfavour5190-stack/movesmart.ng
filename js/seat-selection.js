const params = new URLSearchParams(window.location.search);

const from = params.get("from") || "Abuja";
const to = params.get("to") || "Kaduna";
const date = params.get("date") || "";
const time = params.get("time") || "07:00 AM";
const duration = params.get("duration") || "2h 45m";
const type = params.get("type") || "executive";
const passengers = Number(params.get("passengers")) || 1;
const price = Number(params.get("price")) || 12500;
const available = Number(params.get("seats")) || 8;
const fee = 300;

const seatGrid = document.getElementById("seat-grid");
const message = document.getElementById("seat-message");
const continueBtn = document.getElementById("continue-booking");

const occupied = [2, 5, 8, 11, 16, 19, 1, 6, 7, 12, 15, 20, 4, 9, 10, 13]
    .slice(0, 20 - available);

const freeSeats = [];
let selected = [];

document.getElementById("journey-summary").textContent =
    `${from} → ${to} • ${time} departure • ${duration}`;

document.getElementById("coach-type").textContent =
    `${type === "executive" ? "Executive" : "Standard"} coach • 2 + 2 seating`;

document.getElementById("route").textContent = `${from} → ${to}`;
document.getElementById("trip-date").textContent = `${date} • ${time}`;
document.getElementById("passenger-count").textContent = `${passengers} passenger(s)`;

for (let i = 1; i <= 20; i++) {
    const seat = document.createElement("button");
    seat.className = "seat";
    seat.textContent = String(i).padStart(2, "0");
    seat.disabled = occupied.includes(i);

    if (seat.disabled) {
        seat.classList.add("occupied");
    } else {
        freeSeats.push(i);
    }

    seat.addEventListener("click", () => {
        message.textContent = "";

        if (selected.includes(i)) {
            selected = selected.filter(number => number !== i);
        } else if (selected.length < passengers) {
            selected.push(i);
        } else {
            message.textContent = `Select only ${passengers} seat(s).`;
        }

        updateSummary();
    });

    seatGrid.appendChild(seat);
}

function updateSummary() {
    document.querySelectorAll(".seat").forEach(seat => {
        seat.classList.toggle("selected", selected.includes(Number(seat.textContent)));
    });

    const fare = selected.length * price;
    const serviceFee = selected.length ? fee : 0;

    document.getElementById("selected-seats").textContent = selected.join(", ") || "None";
    document.getElementById("ticket-fare").textContent = `₦${fare.toLocaleString()}`;
    document.getElementById("service-fee").textContent = `₦${serviceFee}`;
    document.getElementById("total-price").textContent = `₦${(fare + serviceFee).toLocaleString()}`;

    continueBtn.disabled = selected.length !== passengers;
}

document.getElementById("recommend-seats").addEventListener("click", () => {
    if (freeSeats.length < passengers) {
        message.textContent = "Not enough available seats.";
        return;
    }

    selected = freeSeats.slice(0, passengers);

    for (let i = 0; i <= freeSeats.length - passengers; i++) {
        const group = freeSeats.slice(i, i + passengers);

        if (group[passengers - 1] - group[0] < selected[passengers - 1] - selected[0]) {
            selected = group;
        }
    }

    message.textContent = "Nearby seats recommended.";
    updateSummary();
});

continueBtn.addEventListener("click", () => {
    params.set("selectedSeats", selected.join(","));
    params.set("fare", price * passengers);
    params.set("fee", fee);
    params.set("total", price * passengers + fee);

    window.location.href = `checkout.html?${params}`;
});

updateSummary();