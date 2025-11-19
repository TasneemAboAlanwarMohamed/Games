const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

const apiUrl = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "5b34fe3900msh892d2ee0a4ca376p108146jsn8e9d18d7a0d1",
    "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
  },
};

const container = document.querySelector("#detailsContainer");

async function getDetails() {
  const res = await fetch(apiUrl, options);
  const game = await res.json();
  displayDetails(game);
}

function displayDetails(game) {
  container.innerHTML = `
  
  <h1 class="mb-4 h1">Game Details</h1>
     <div class="col-md-4 text-white">
            
            <img src="${game.thumbnail}" class='w-100' alt="">
           </div>
           <div class="col-md-8 ">
            <h2 class=' fs-3 fw-lighter '><span class='fs-2'>Title :</span> ${game.title}</</h2>
            <p class=' fs-5 fw-lighter text-warning '><span class='fs-3 text-white'>Category :</span> ${game.genre}</span></p>
            <p class=' fs-5 fw-lighter text-warning '><span class='fs-3 text-white'>Platform :</span> ${game.platform}</span></p>
            <p class=' fs-5 fw-lighter text-warning'><span class='fs-3 text-white '>Status :</span> ${game.status} </p>
            <p class='mt-3 fs-6 fw-lighter'>${game.description}</p>
            <a href="${game.game_url}" class="btn btn-outline-warning text-white"> show Game</a>
           </div>
  `;
}

getDetails();

let closeBtn = document.querySelector('.icon');

closeBtn.addEventListener('click', () => {
  window.location.href = 'index.html';
})