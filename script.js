const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error-message");

const API_BASE_URL = "https://api.jikan.moe/v4/anime";

const fetchAnime = async (query) => {
	const logPrefix = "fetchAnime :";

	resultsDiv.innerHTML = "";
	errorDiv.style.display = "none";
	loadingDiv.style.display = "block";

	try {
		const url = `${API_BASE_URL}?q=${encodeURIComponent(query)}&limit=20`;
		const response = await axios.get(url);
		const animeData = response.data.data;

		if (animeData.length === 0) {
			resultsDiv.innerHTML = '<p class="text-center">No results found.</p>';
		} else {
			displayResults(animeData);
		}
	} catch (error) {
		console.error(`${logPrefix} ${error}`);
		errorDiv.textContent = `An error occurred : ${error.message}. Please try again later.`;
		errorDiv.style.display = "block";
	} finally {
		loadingDiv.style.display = "none";
	}
};

const displayResults = (animeList) => {
	resultsDiv.innerHTML = "";

	animeList.forEach((anime) => {
		const cardDiv = document.createElement("div");
		cardDiv.className = "col";

		const cardHtml = `
            <div class="card-container">
                <img src="${
									anime.images.jpg.image_url
								}" class="card-img-top" alt="${anime.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title mt-2">${anime.title}</h5>
                    <p class="card-text text-muted mb-2">Score: ${
											anime.score || "N/A"
										}</p>
                    <p class="card-text flex-grow-1">${
											anime.synopsis
												? anime.synopsis.substring(0, 150) + "..."
												: "No synopsis available."
										}</p>
                    <a href="${
											anime.url
										}" class="btn btn-primary mt-auto" target="_blank">More Info</a>
                </div>
            </div>
        `;
		cardDiv.innerHTML = cardHtml;
		resultsDiv.appendChild(cardDiv);
	});
};

searchForm.addEventListener("submit", (e) => {
	e.preventDefault();
	const query = searchInput.value.trim();
	if (query) {
		fetchAnime(query);
	}
});
