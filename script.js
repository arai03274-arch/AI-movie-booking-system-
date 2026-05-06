let movies = [
    {name: "Avengers", genre: "Action"},
    {name: "Pushpa", genre: "Action"},
    {name: "KGF", genre: "Action"},
    {name: "3 Idiots", genre: "Comedy"},
    {name: "Interstellar", genre: "Sci-Fi"},
    {name: "Jawan", genre: "Action"},
    {name: "Pathaan", genre: "Action"},
    {name: "Drishyam", genre: "Thriller"},
    {name: "Dangal", genre: "Drama"},
    {name: "Bahubali", genre: "Epic"}
];

let favorites = [];

// 🎬 Display Movies
function displayMovies(list) {
    let html = "";

    list.forEach(m => {
        html += `
        <div class="movie">
            <h3>${m.name}</h3>
            <p>${m.genre}</p>
            <button class="book-btn" onclick="selectMovie('${m.name}')">🎟 Book</button>
            <button class="fav-btn" onclick="addFav('${m.name}')">❤️</button>
        </div>`;
    });

    document.getElementById("movieList").innerHTML = html;
}

// 🎟 Book movie → FIXED FLOW 🔥
function selectMovie(movie) {
    localStorage.setItem("selectedMovie", movie);

    // 👉 NEW: go to mall page instead of seat
    window.location.href = "mall.html";
}

// ❤️ Add to favorites
function addFav(movie) {
    if (!favorites.includes(movie)) {
        favorites.push(movie);
        alert("❤️ Added to favorites: " + movie);
    } else {
        alert("Already in favorites!");
    }
}

// 🔍 Search functionality
function searchMovie() {
    let val = document.getElementById("search").value.toLowerCase();

    let filtered = movies.filter(m =>
        m.name.toLowerCase().includes(val)
    );

    displayMovies(filtered);
}

// 🌙 Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle("light-mode");
}

// 🚀 Load movies on start
displayMovies(movies);