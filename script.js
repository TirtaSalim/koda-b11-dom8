const view = document.querySelector(".view");
const url = new URL(window.location.href);
const origin = url.origin;
const path = url.pathname;
const search = url.searchParams.get("search") || "";
const rawPage = Number(url.searchParams.get("page"));
const page = rawPage > 0 ? rawPage : 1;
const perPage = 6;
const start = (page - 1) * perPage;
const last = page * perPage;
let api = "https://rickandmortyapi.com/api/character";
if (search !== "") {
  api = "https://rickandmortyapi.com/api/character?name=" + search;
}
fetch(api)
  .then((response) => response.json())
  .then((data) => {
    if (!data.results) {
      const p = document.createElement("p");
      p.textContent = "Not found";
      view.append(p);
      return;
    }
    const list = data.results;
    list.slice(start, last).forEach((character) => {
      const card = document.createElement("div")
      card.className = "card"
      const imgChar = document.createElement("img");
      imgChar.src = character.image;
      const nameChar = document.createElement("p");
      nameChar.textContent = character.name;

      card.append(imgChar, nameChar);
      view.append(card);
    });
    const nav = document.createElement("div")
    nav.className = "pagination"
    const totalPages = Math.ceil(list.length / perPage);
    for (let i = 0; i < totalPages; i++) {
      const btn = document.createElement("a");
      btn.textContent = i + 1;
      btn.setAttribute("href", origin + path + "?search=" + search + "&page=" + (i + 1));
      nav.append(btn);
    }
    view.append(nav);
  });
