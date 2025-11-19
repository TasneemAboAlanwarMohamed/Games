import { gameCard } from "./ui.js";

const container = document.getElementById('gamesContainer');
const categories = ['MMORPG', 'SHOOTER', 'SAILING', 'PERMADEATH', 'SUPERHERO', 'PIXEL'];

export function setUpCategories(){

  document.querySelectorAll('[data-category]').forEach(link =>{
    link.addEventListener('click', () => {

      let category = link.dataset.category.toLowerCase();
      loadGames(category);

    })
  })
}

export async function loadGames(category = 'MMORPG'){

  container.innerHTML = `<h3 class='text-white text-center'>loading...</h3>`;

  const url = `const url = https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=${category}&sort-by=release-date;`;
  const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '5b34fe3900msh892d2ee0a4ca376p108146jsn8e9d18d7a0d1',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	} 
};

  const response = await fetch(url, options);
  const data = await response.json();

  displayGames(data);
}


// function displayGames(list){
//   container.innerHTML = '';

//   list.forEach(game => {
//     container.innerHTML += gameCard(game);
//   });
// }