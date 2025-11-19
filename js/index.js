import { gameCard } from "./ui.js";

const apiUrl = "https://free-to-play-games-database.p.rapidapi.com/api/games";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "5b34fe3900msh892d2ee0a4ca376p108146jsn8e9d18d7a0d1",
    "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
  },
};

const container = document.querySelector("#gamesContainer");


async function getGames(category = "mmorpg") {
  const url = `${apiUrl}?category=${category}`;
  const res = await fetch(url, options);
  const data = await res.json();
  displayGames(data);
}

function displayGames(games) {
  container.innerHTML = games.map(game => gameCard(game)).join("");
}


document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));

    link.classList.add("active");

    const category = link.dataset.category.toLowerCase();
    getGames(category);
  });
});


getGames("mmorpg");