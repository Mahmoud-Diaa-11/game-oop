import { GetApi } from "./api.js";

export class Details {
  constructor() {
    this.details = document.getElementById("details");
    this.home = document.getElementById("home");
    this.btnClose = document.getElementById("btnClose");
    this.api = new GetApi();
  }

  async showGameDetails(id) {
    const loader = document.getElementById("loader-container");
    loader.classList.remove("d-none");
    const game = await this.api.getGameDetails(id);
    loader.classList.add("d-none");
    this.details.classList.remove("d-none");
    this.details.innerHTML = `

<div class="container">
       <div
          class="header d-flex justify-content-between align-items-center py-4"
        >
          <h1 class="text-white">Details Game</h1>
          <button class="btn-close btn-close-white" id="btnClose"></button>
        </div>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="details-img">
              <img class="w-100" src="${game.thumbnail}" alt="" />
            </div>
          </div>
          <div class="col-md-8">
            <div class="details-content">
              <h3>Title: ${game.title}</h3>
              <p>Category: <span class="py-1 px-2">MMORPG</span></p>
              <p>Platform: <span class="py-1 px-2">${game.platform}</span></p>
              <p>Status: <span class="py-1 px-2">${game.genre}</span></p>
              <p class="description">
     ${game.description}
              </p>
            <a href="${game.game_url}" target="_blank" class="btn btn-outline-warning text-white mt-2">
 show Game
</a>
            </div>
          </div>
        </div>
      </div></div>

    `;

    btnClose.addEventListener("click", () => {
      this.details.classList.add("d-none");
      this.home.classList.remove("d-none");
    });
  }
}
