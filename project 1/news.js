// news.js
document.addEventListener("DOMContentLoaded", () => {
  const newsGrid = document.getElementById("newsGrid");
  const recommendedContainer = document.getElementById("recommendedContainer");
  const categoryButtons = document.querySelectorAll(".category-btn");

  let allArticles = [];

  fetch("news.json")
    .then(res => res.json())
    .then(data => {
      allArticles = data;
      renderGrid(allArticles);
      renderRecommended(allArticles.slice(0,5), recommendedContainer);
    })
    .catch(err => {
      // console.error(err);
      // newsGrid.innerHTML = "<p class='text-danger'>Failed to load news.</p>";
    });

  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // visual active toggle
      categoryButtons.forEach(b => b.classList.remove("btn-dark"));
      categoryButtons.forEach(b => b.classList.add("btn-outline-dark"));
      btn.classList.remove("btn-outline-dark");
      btn.classList.add("btn-dark");

      const cat = btn.dataset.category;
      if (cat === "all") renderGrid(allArticles);
      else renderGrid(allArticles.filter(a => a.category && a.category.toLowerCase() === cat.toLowerCase()));
    });
  });

  function renderGrid(arr) {
    newsGrid.innerHTML = "";
    if (!arr.length) {
      newsGrid.innerHTML = `<p class="text-muted text-center w-100">No news in this category.</p>`;
      return;
    }
    arr.forEach(item => {
      const col = document.createElement("div");
      col.className = "col-md-4 col-sm-6";
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" class="card-img-top">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${escapeHtml(item.title)}</h5>
            <p class="card-text text-muted-small">${escapeHtml(item.description)}</p>
            <div class="mt-auto">
              <a href="article.html?id=${encodeURIComponent(item.id)}" class="btn btn-warning btn-sm">Read More</a>
            </div>
          </div>
        </div>
      `;
      newsGrid.appendChild(col);
    });
  }
});

function escapeHtml(text) {
  if (!text) return "";
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderRecommended(list) {
    if (!recommendedContainer) return;
    recommendedContainer.innerHTML = "";
    list.forEach(a => {
      const div = document.createElement("div");
      div.className = "recommended-card";
      div.innerHTML = `
        <a href="article.html?id=${encodeURIComponent(a.id)}" class=" text-decoration-none text-dark">
          <div class="card border-0 shadow-sm">
            <img src="${a.image}" alt="${escapeHtml(a.title)}" class="card-img-top rounded " style="height:120px; object-fit:cover;">
            <div class="card-body p-2">
              <h6 class="card-title small fw-semibold">${escapeHtml(a.title)}</h6>
            </div>
          </div>
        </a>
      `;
      recommendedContainer.appendChild(div);
    });
  }