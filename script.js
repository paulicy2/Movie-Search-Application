// =========================
// Movie Search App
// Lesson 9
// =========================

// Your OMDb API Key
const API_KEY = "87605b51";

// Get HTML Elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const movieContainer = document.getElementById("movieContainer");
const favoritesContainer = document.getElementById("favoritesContainer");

// Load favourite movie when page opens
loadFavoriteMovie();

// Search Button Click
searchBtn.addEventListener("click", function () {

    const movieName = searchInput.value.trim();

    if (movieName === "") {
        loading.textContent = "⚠️ Please enter a movie title.";
        movieContainer.innerHTML = "";
        return;
    }

    searchMovie(movieName);

});

// Search Movie
async function searchMovie(movieName) {

    loading.textContent = "🔍 Searching...";
    movieContainer.innerHTML = "";

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${movieName}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        loading.textContent = "";

        if (data.Response === "False") {

            movieContainer.innerHTML = "<h2>Movie not found 😢</h2>";
            return;

        }

        movieContainer.innerHTML = `
        <div class="movie-card">

            <img src="${data.Poster}" alt="${data.Title}">

            <div class="movie-details">

                <h2>${data.Title}</h2>

                <p><strong>Year:</strong> ${data.Year}</p>

                <p><strong>Genre:</strong> ${data.Genre}</p>

                <p><strong>Runtime:</strong> ${data.Runtime}</p>

                <p><strong>IMDb Rating:</strong> ⭐ ${data.imdbRating}</p>

                <p><strong>Plot:</strong> ${data.Plot}</p>

                <button id="saveBtn">⭐ Save to Favourites</button>

            </div>

        </div>
        `;

        const saveBtn = document.getElementById("saveBtn");

        saveBtn.addEventListener("click", function () {

            localStorage.setItem("favoriteMovie", JSON.stringify(data));

            alert("⭐ Movie saved!");

            loadFavoriteMovie();

        });

    } catch (error) {

        loading.textContent = "Something went wrong.";

        console.error(error);

    }

}

// Load Favourite Movie
function loadFavoriteMovie() {

    const favoriteMovie = localStorage.getItem("favoriteMovie");

    if (!favoriteMovie) {

        favoritesContainer.innerHTML = "<p>No favourite movie saved yet.</p>";

        return;

    }

    const movie = JSON.parse(favoriteMovie);

    favoritesContainer.innerHTML = `
    <div class="movie-card">

        <img src="${movie.Poster}" alt="${movie.Title}">

        <div class="movie-details">

            <h3>${movie.Title}</h3>

            <p><strong>Year:</strong> ${movie.Year}</p>

            <p><strong>IMDb:</strong> ⭐ ${movie.imdbRating}</p>

        </div>

    </div>
    `;

}