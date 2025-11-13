export class GetApi {
  constructor() {
    this.baseUrl = "https://free-to-play-games-database.p.rapidapi.com/api";
    this.option = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "c3f717f123msh229190f9633bd05p1a79e8jsn3f1d87648a2b",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
  }
  async getGameDetails(id) {
    let response = await fetch(`${this.baseUrl}/game?id=${id}`, this.option);
    let data = await response.json();
    return data;
  }
  async getGames(category) {
    let response = await fetch(
      `${this.baseUrl}/games?category=${category}`,
      this.option
    );
    let data = await response.json();
    return data;
  }
}
