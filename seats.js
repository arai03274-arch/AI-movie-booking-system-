let container = document.getElementById("seatContainer");
let priceDisplay = document.getElementById("price");

let seatPrice = 200;
let selectedSeats = [];

let ticketLimit = parseInt(localStorage.getItem("tickets")) || 3;

// CREATE 120 SEATS
for (let i = 0; i < 120; i++) {

    let seat = document.createElement("div");
    seat.classList.add("seat");

    // RANDOM BOOKED SEATS
    if (Math.random() < 0.2) {
        seat.classList.add("booked");
    }

    seat.addEventListener("click", () => {

        if (seat.classList.contains("booked")) return;

        if (seat.classList.contains("selected")) {
            seat.classList.remove("selected");
            selectedSeats = selectedSeats.filter(s => s !== i);
        } 
        else {

            if (selectedSeats.length >= ticketLimit) {
                alert("🎟 Max tickets selected!");
                return;
            }

            seat.classList.add("selected");
            selectedSeats.push(i);
        }

        priceDisplay.innerText = selectedSeats.length * seatPrice;
    });

    container.appendChild(seat);
}


// 🤖 AI SEAT SUGGESTION
function suggestSeats() {

    let seats = document.querySelectorAll(".seat");

    selectedSeats = [];
    seats.forEach(s => s.classList.remove("selected"));

    let bestStart = 54; // center

    for (let i = 0; i < ticketLimit; i++) {
        if (!seats[bestStart + i].classList.contains("booked")) {
            seats[bestStart + i].classList.add("selected");
            selectedSeats.push(bestStart + i);
        }
    }

    priceDisplay.innerText = selectedSeats.length * seatPrice;

    alert("🤖 Best seats selected!");
}


// 👉 PROCEED
function proceed() {

    if (selectedSeats.length === 0) {
        alert("Select seats first!");
        return;
    }

    localStorage.setItem("seats", selectedSeats.join(","));
    localStorage.setItem("totalPrice", selectedSeats.length * seatPrice);

    window.location.href = "payment.html";
}