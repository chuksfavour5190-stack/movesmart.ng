const booking = JSON.parse(sessionStorage.getItem("booking")) || {
    reference: "MS-2406-0831",
    from: "Abuja",
    to: "Kaduna",
    date: "24 November 2026",
    departure: "07:00 AM",
    arrival: "09:45 AM",
    name: "Sample passenger",
    seats: "03",
    passengers: 1,
    type: "Executive",
    total: 12800
};

document.getElementById("booking-reference").textContent = booking.reference;
document.getElementById("route").textContent = `${booking.from} → ${booking.to}`;
document.getElementById("trip-date").textContent = booking.date;
document.getElementById("departure").textContent = booking.departure;
document.getElementById("arrival").textContent = booking.arrival;
document.getElementById("passenger-name").textContent = booking.name;
document.getElementById("selected-seats").textContent = booking.seats;
document.getElementById("passenger-count").textContent = booking.passengers;
document.getElementById("coach-type").textContent = booking.type;
document.getElementById("total-price").textContent = `₦${booking.total.toLocaleString()}`;

const journey = `MoveSmart Nigeria
Booking: ${booking.reference}
Route: ${booking.from} to ${booking.to}
Date: ${booking.date}
Departure: ${booking.departure}
Arrival: ${booking.arrival}
Bus type: ${booking.type}
Seats: ${booking.seats}
Passengers: ${booking.passengers}`;

new QRCode(document.getElementById("qrcode"), {
    text: journey,
    width: 140,
    height: 140
});

document.getElementById("download-ticket").addEventListener("click", () => {
    html2pdf().set({
        filename: `MoveSmart-${booking.reference}.pdf`,
        margin: 10,
        html2canvas: { scale: 3 }
    }).from(document.getElementById("ticket")).save();
});

document.getElementById("share-trip").addEventListener("click", async () => {
    try {
        if (navigator.share) {
            await navigator.share({ title: "My MoveSmart Trip", text: journey });
        } else {
            await navigator.clipboard.writeText(journey);
            document.getElementById("ticket-message").textContent =
                "Journey details copied successfully.";
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            document.getElementById("ticket-message").textContent =
                "Unable to share journey details.";
        }
    }
});