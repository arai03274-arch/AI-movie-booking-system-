// ---------- LOAD DATA ----------
function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerText = value ?? "";
}

setText("movie", localStorage.getItem("selectedMovie"));
setText("mall",  localStorage.getItem("mall"));
setText("time",  localStorage.getItem("showTime"));
setText("seats", localStorage.getItem("seats"));
setText("price", localStorage.getItem("totalPrice"));

const loader = document.getElementById("loader");

// ---------- BACK ----------
function goBack() {
    window.history.back();
}

// ---------- UPI PAYMENT ----------
function payUPI() {
    let upiInput = document.getElementById("upi");

    if (!upiInput) {
        alert("UPI input not found!");
        return;
    }

    let upi = upiInput.value.trim();

    if (!upi || !upi.includes("@")) {
        alert("❌ Invalid UPI ID");
        return;
    }

    processPayment("UPI");
}

// ---------- CARD PAYMENT ----------
function payCard() {
    let card = prompt("Enter card number:");

    if (!card || card.length < 12) {
        alert("❌ Invalid card number");
        return;
    }

    processPayment("Card");
}

// ---------- PAYMENT FLOW ----------
function processPayment(method) {
    if (!loader) return;

    loader.classList.remove("hidden");
    loader.innerText = "⏳ Processing " + method + " payment...";

    setTimeout(() => {
        loader.innerText = "✅ Payment Successful!";

        setTimeout(() => {
            loader.classList.add("hidden");
            showTicketPopup();
        }, 1200);

    }, 2000);
}

// ---------- BASE URL (IMPORTANT) ----------
function getBaseURL() {
    // 👉 SAME WIFI IP hona chahiye (ipconfig se)
    return "http://192.168.1.5:5500";
}

// ---------- POPUP + QR ----------
function showTicketPopup() {

    const movie = localStorage.getItem("selectedMovie") || "";
    const mall  = localStorage.getItem("mall") || "";
    const time  = localStorage.getItem("showTime") || "";
    const seats = localStorage.getItem("seats") || "";
    const price = localStorage.getItem("totalPrice") || "";

    const base = getBaseURL();

    const link = `${base}/ticket.html?movie=${encodeURIComponent(movie)}&mall=${encodeURIComponent(mall)}&time=${encodeURIComponent(time)}&seats=${encodeURIComponent(seats)}&price=${encodeURIComponent(price)}`;

    const popup = document.getElementById("ticketPopup");
    const details = document.getElementById("ticketDetails");
    const qrBox = document.getElementById("qrcode");

    if (!popup || !details || !qrBox) return;

    // lock scroll
    document.body.style.overflow = "hidden";

    // show popup
    popup.classList.remove("hidden");

    // details
    details.innerText =
`🎬 ${movie}
🏬 ${mall}
⏰ ${time}
💺 Seats: ${seats}
💰 ₹${price}`;

    // clear old QR
    qrBox.innerHTML = "";

    // generate QR
    new QRCode(qrBox, {
        text: link,
        width: 220,
        height: 220
    });
}

// ---------- CLOSE POPUP ----------
function closeTicket() {
    const popup = document.getElementById("ticketPopup");
    if (popup) popup.classList.add("hidden");

    document.body.style.overflow = "auto";
}

// ---------- DONE BUTTON ----------
function finishBooking() {
    localStorage.clear();
    window.location.href = "index.html";
}

// ======================================================
// 🤖 ARON AI CHATBOT
// ======================================================

function toggleChat() {
    let body = document.getElementById("chatBody");
    if (!body) return;

    body.style.display = body.style.display === "block" ? "none" : "block";
}

function sendMessage() {
    let input = document.getElementById("userInput");
    let chat = document.getElementById("messages");

    if (!input || !chat) return;

    let msg = input.value.trim().toLowerCase();
    if (!msg) return;

    chat.innerHTML += `<p>👤 ${msg}</p>`;

    let reply = getBotReply(msg);

    setTimeout(() => {
        chat.innerHTML += `<p>🤖 ${reply}</p>`;
        chat.scrollTop = chat.scrollHeight;
    }, 400);

    input.value = "";
}

function getBotReply(msg) {

    if (msg.includes("price")) return "Ticket price depends on number of seats 🎟";
    if (msg.includes("seat")) return "Select seats from the seat layout 🎯";
    if (msg.includes("payment")) return "We support UPI & Card payments 💳";
    if (msg.includes("hello") || msg.includes("hi")) return "Hello! I'm Aron 🤖";
    if (msg.includes("movie")) return "Movies are selected from homepage 🎬";
    if (msg.includes("ticket")) return "Your ticket will appear after payment ✅";

    return "I didn't understand 🤔 Try asking about seats, payment or movie";
}