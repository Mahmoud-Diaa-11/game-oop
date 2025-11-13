import { DisplayData } from "./ui.js";
import { Details } from "./details.js";

const details = new Details();
const ui = new DisplayData(details);

const categoryLinks = document.querySelectorAll(".nav-link");

categoryLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const category = e.target.getAttribute("data-category");

    categoryLinks.forEach((links) => links.classList.remove("active"));
    e.target.classList.add("active");

    ui.showGames(category);
  });
});

ui.showGames();
