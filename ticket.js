let params = new URLSearchParams(window.location.search);

// Try URL data first
let movie = params.get("movie") || localStorage.getItem("selectedMovie");
let mall  = params.get("mall")  || localStorage.getItem("mall");
let time  = params.get("time")  || localStorage.getItem("showTime");
let seats = params.get("seats") || localStorage.getItem("seats");
let price = params.get("price") || localStorage.getItem("totalPrice");

// Show data
document.getElementById("movie").innerText = movie;
document.getElementById("mall").innerText = mall;
document.getElementById("time").innerText = time;
document.getElementById("seats").innerText = seats;
document.getElementById("price").innerText = price;

// QR generate (same page link)
let fullLink = window.location.href;

new QRCode(document.getElementById("qrcode"), {
    text: fullLink,
    width: 150,
    height: 150
});