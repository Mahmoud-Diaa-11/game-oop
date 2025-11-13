import { GetApi } from "./api.js";

export class DisplayData {
  constructor(detailsInstance) {
    this.rowData = document.getElementById("rowData");
    this.api = new GetApi();
    this.detailsInstance = detailsInstance;
    this.home = document.getElementById("home");
  }

  async showGames(category = "mmorpg") {
    const loader = document.getElementById("loader-container");
    loader.classList.remove("d-none"); 
    const games = await this.api.getGames(category);
    this.displayData(games);
    loader.classList.add("d-none");
  }

  displayData(games) {
    let box = "";
    for (let i = 0; i < games.length; i++) {
      box += `
        <div class="card-item col-md-6 col-lg-4 col-xl-3" data-id="${
          games[i].id
        }">
          <div class="card bg-transparent">
            <div class="card-body">
              <img src="${games[i].thumbnail}" class="card-img-top" alt="${
        games[i].title
      }" />
              <div class="body-content d-flex justify-content-between mt-2">
                <h3 class="fs-6 text-white">${games[i].title}</h3>
                <span class="text-white py-1 px-2">Free</span>
              </div>
              <p class="text-center m-0">${games[i].short_description.slice(
                0,
                40
              )}...</p>
            </div>
            <div class="card-footer d-flex justify-content-between">
              <span class="text-white py-1 px-2">${games[i].genre}</span>
              <span class="text-white py-1 px-2">${games[i].platform}</span>
            </div>
          </div>
        </div>`;
    }

    this.rowData.innerHTML = box;

    document.querySelectorAll(".card-item").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        this.detailsInstance.showGameDetails(id);
        this.home.classList.add("d-none");
      });
    });
  }
}
