const params = new URLSearchParams(window.location.search);

const from = params.get("from") || "Abuja";
const to = params.get("to") || "Kaduna";
const date = params.get("date") || new Date().toISOString().split("T")[0];
const passengers = params.get("passengers") || 1;

const journey = { from, to, date, passengers };
const cards = Array.from(document.querySelectorAll(".trip-card"));
const fare = document.getElementById("fare-range");
const sort = document.getElementById("sort-trips");
const tripList = document.getElementById("trip-list");

document.getElementById("journey-summary").textContent =
    `${from} → ${to} • ${date} • ${passengers} passenger(s)`;

document.getElementById("update-search").href =
    `../index.html?${new URLSearchParams(journey)}#trip-search`;

cards.forEach(card => {
    card.querySelector(".departure-info p").textContent = from;
    card.querySelector(".arrival-info h3").textContent = to;

    const booking = new URLSearchParams(Object.assign({}, journey, card.dataset));
    card.querySelector("a").href = `seat-selection.html?${booking}`;
});

function filterTrips() {
    const departure = Array.from(document.querySelectorAll('[name="departure"]:checked')).map(input => input.value);
    const types = Array.from(document.querySelectorAll('[name="bus-type"]:checked')).map(input => input.value);

    let count = 0;

    cards.forEach(card => {
        const trip = card.dataset;

        const show = Number(trip.price) <= Number(fare.value) &&
            Number(trip.seats) >= Number(passengers) &&
            (!departure.length || departure.includes(trip.departure)) &&
            (!types.length || types.includes(trip.type));

        card.style.display = show ? "" : "none";

        if (show) count++;
    });

    document.getElementById("trip-count").textContent = `${count} trips found (Demo)`;
    document.getElementById("no-trips").hidden = count > 0;
    document.getElementById("fare-value").textContent =
        `₦10,000 – ₦${Number(fare.value).toLocaleString()}`;
}

sort.addEventListener("change", () => {
    const sorted = cards.slice();

    if (sort.value === "lowest") sorted.sort((a, b) => a.dataset.price - b.dataset.price);
    if (sort.value === "highest") sorted.sort((a, b) => b.dataset.price - a.dataset.price);

    sorted.forEach(card => tripList.appendChild(card));
});

document.querySelectorAll(".filter-group input").forEach(input => {
    input.addEventListener("input", filterTrips);
});

document.getElementById("reset-filters").addEventListener("click", () => {
    document.querySelectorAll(".filter-group input[type='checkbox']").forEach(input => input.checked = false);

    fare.value = 30000;
    sort.value = "recommended";

    cards.forEach(card => tripList.appendChild(card));
    filterTrips();
});

filterTrips();