const grid = document.querySelector("#recipe-grid");
const searchInput = document.querySelector("#search-input");
const prepSelect = document.querySelector("#prep-select");
const cookSelect = document.querySelector("#cook-select");
const resultCount = document.querySelector("#result-count");
const emptyMessage = document.querySelector("#empty-message");
const form = document.querySelector("#filters");
let allRecipes = [];
async function loadRecipes() {
  const response = await fetch("./data.json");
  allRecipes = await response.json();
  showRecipes();
}
function showRecipes() {
  const searchText = searchInput.value.trim().toLowerCase();
  const maxPrep = prepSelect.value;
  const maxCook = cookSelect.value;
  const filtered = allRecipes.filter(function (recipe) {
    const inTitle = recipe.title.toLowerCase().includes(searchText);
    const inIngredients = recipe.ingredients
      .join(" ")
      .toLowerCase()
      .includes(searchText);
    const matchesSearch = inTitle || inIngredients;
    const matchesPrep = maxPrep === "" || recipe.prepMinutes <= Number(maxPrep);
    const matchesCook = maxCook === "" || recipe.cookMinutes <= Number(maxCook);
    return matchesSearch && matchesPrep && matchesCook;
  });
  grid.innerHTML = filtered.map(createCard).join("");
  resultCount.textContent = filtered.length + " recipe(s) found";
  emptyMessage.hidden = filtered.length > 0;
}
function createCard(recipe) {
  return `
    <li class="card">
      <img src="${recipe.image.small}" alt="${recipe.title}" loading="lazy">
      <div class="card-body">
        <h2>${recipe.title}</h2>
        <p>${recipe.overview}</p>
        <ul class="meta">
          <li>Servings: ${recipe.servings}</li>
          <li>Prep: ${recipe.prepMinutes} mins</li>
          <li>Cook: ${recipe.cookMinutes} mins</li>
        </ul>
        <a class="button" href="./recipe.html?slug=${recipe.slug}">View recipe</a>
      </div>
    </li>
  `;
}
searchInput.addEventListener("input", showRecipes);
prepSelect.addEventListener("change", showRecipes);
cookSelect.addEventListener("change", showRecipes);
form.addEventListener("submit", function (event) {
  event.preventDefault();
});
loadRecipes();
