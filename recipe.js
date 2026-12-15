const container = document.querySelector("#recipe");
const breadcrumbTitle = document.querySelector("#breadcrumb-title");
const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
async function loadRecipe() {
  const response = await fetch("./data.json");
  const recipes = await response.json();
  const recipe = recipes.find(function (item) {
    return item.slug === slug;
  });
  if (recipe === undefined) {
    breadcrumbTitle.textContent = "Not found";
    container.innerHTML = `
      <h1>Recipe not found</h1>
      <p><a href="./recipes.html">Back to all recipes</a></p>
    `;
    return;
  }
  showRecipe(recipe);
}
function showRecipe(recipe) {
  document.title = "Healthy Recipe Finder | " + recipe.title;
  breadcrumbTitle.textContent = recipe.title;
  const ingredientsHtml = recipe.ingredients
    .map(function (item) {
      return "<li>" + item + "</li>";
    })
    .join("");
  const stepsHtml = recipe.instructions
    .map(function (step) {
      return "<li>" + step + "</li>";
    })
    .join("");
  container.innerHTML = `
    <div class="detail-top">
      <img class="detail-image" src="${recipe.image.large}" alt="${recipe.title}">
      <div>
        <h1>${recipe.title}</h1>
        <p class="detail-overview">${recipe.overview}</p>
        <ul class="meta meta-box">
          <li><strong>Servings</strong> ${recipe.servings}</li>
          <li><strong>Prep</strong> ${recipe.prepMinutes} mins</li>
          <li><strong>Cook</strong> ${recipe.cookMinutes} mins</li>
        </ul>
      </div>
    </div>
    <div class="detail-lists">
      <section>
        <h2>Ingredients</h2>
        <ul class="bullet-list">${ingredientsHtml}</ul>
      </section>
      <section>
        <h2>Instructions</h2>
        <ol class="step-list">${stepsHtml}</ol>
      </section>
    </div>
  `;
}
loadRecipe();
