

 export function gameCard(game) {
  return `
    <div class= "col-6 col-md-3 d-flex">
      <div onclick="location.href='details.html?id=${game.id}'"
           class="game-card text-white text-center border border-black border-1 rounded-2 flex-fill">
        
        <div class="card-info p-3">
          <figure>
            <img src="${game.thumbnail}" class="img-fluid" alt="">
            <div class="overlay"></div>
          </figure>

          <figcaption>
            <div class="card-caption d-flex justify-content-between align-items-center">
              <h3 class="h5 card-title text-left">${game.title}</h3>
              <span class="free py-1 px-2">Free</span>
            </div>
          </figcaption>

          <p class="second-color my-3 mt-auto">
            ${game.short_description.split(" ").slice(0, 10).join(" ")}...
          </p>
        </div>

        <footer class="bottom-card">
          <div class="line"></div>
          <div class="card-footer p-1 d-flex justify-content-between">
            <span class="h6 span-backColor rounded-2 px-1">${game.genre}</span>
            <span class="h6 span-backColor rounded-2 px-1">${game.platform}</span>
          </div>
        </footer>
      </div>
    </div>
  `;
}
        
    
    

