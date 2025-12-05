// article.js
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const articleRoot = document.getElementById("articleRoot");
  const recommendedContainer = document.getElementById("recommendedContainer");

  if (!id) {
    articleRoot.innerHTML = "<p class='text-danger'>Article not specified.</p>";
    return;
  }

  fetch("news.json")
    .then(res => res.json())
    .then(data => {
      const article = data.find(a => a.id === id);
      if (!article) {
        articleRoot.innerHTML = "<p class='text-danger'>Article not found.</p>";
        renderRecommended(data.slice(0,5));
        return;
      }

      articleRoot.innerHTML = `
        <div class="mb-3">
          <h1 class="fw-bold">${escapeHtml(article.title)}</h1>
          <p class="text-muted-small">${escapeHtml(article.description)}</p>
          <img src="${article.image}" alt="${escapeHtml(article.title)}" class="article_img my-3 rounded">
          <p>${escapeHtml(article.content)}</p>
        </div>
      `;

      // Recommended: show other articles excluding current
      const others = data.filter(a => a.id !== id).slice(0,5);
      renderRecommended(others);
    })
    .catch(err => {
      console.error(err);
      articleRoot.innerHTML = "<p class='text-danger'>Failed to load article.</p>";
    });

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
});

function escapeHtml(text) {
  if (!text) return "";
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
