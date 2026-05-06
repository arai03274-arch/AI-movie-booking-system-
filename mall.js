let selectedMall = "";
let selectedTime = "";

function selectShow(mall, time) {
    selectedMall = mall;
    selectedTime = time;

    document.getElementById("ticketInput").value = "";
    document.getElementById("ticketPopup").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("ticketPopup").classList.add("hidden");
}

function confirmTickets() {
    let tickets = document.getElementById("ticketInput").value;

    if (!tickets || tickets <= 0) {
        alert("Enter valid number!");
        return;
    }

    localStorage.setItem("mall", selectedMall);
    localStorage.setItem("showTime", selectedTime);
    localStorage.setItem("tickets", tickets);

    document.querySelector(".popup-box").innerHTML = "<h2>⏳ Processing...</h2>";

    setTimeout(() => {
        window.location.href = "seats.html";
    }, 1200);
}

// ENTER key support
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("ticketInput").addEventListener("keypress", function(e) {
        if (e.key === "Enter") confirmTickets();
    });
});