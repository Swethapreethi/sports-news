// // index.js
// document.addEventListener("DOMContentLoaded", () => {
//   const homeNewsContainer = document.getElementById("homeNewsContainer");
//   const recommendedContainer = document.getElementById("recommendedContainer");

//   fetch("news.json")
//     .then(res => res.json())
//     .then(data => {
//       // show first 4 as headlines on home
//       const headlines = data.slice(0, 4);
//       headlines.forEach(item => {
//         const col = document.createElement("div");
//         col.className = "col-md-3 col-sm-6";
//         col.innerHTML = `
//           <div class="card h-100 shadow-sm">
//             <img src="${item.image}" alt="${escapeHtml(item.title)}" class="card-img-top">
//             <div class="card-body d-flex flex-column">
//               <h5 class="card-title">${escapeHtml(item.title)}</h5>
//               <p class="card-text text-muted-small">${escapeHtml(item.description)}</p>
//               <a href="article.html?id=${encodeURIComponent(item.id)}" class="btn btn-warning mt-auto btn-sm">Read More</a>
//             </div>
//           </div>
//         `;
//         homeNewsContainer.appendChild(col);
//       });

//       // recommended: pick next 5 or all if fewer
//       const rec = data.slice(0, 5);
//       renderRecommended(rec, recommendedContainer);
//     })
//     .catch(err => {
//       console.error(err);
//       document.getElementById("homeNewsContainer").innerHTML = "<p class='text-danger'>Failed to load news.</p>";
//     });
// });

// // helper to render recommended cards into a container
// function renderRecommended(articles, container) {
//   if (!container) return;
//   container.innerHTML = "";
//   articles.forEach(a => {
//     const card = document.createElement("div");
//     card.className = "recommended-card";
//     card.innerHTML = `
//       <a href="article.html?id=${encodeURIComponent(a.id)}" class="text-decoration-none text-dark">
//         <div class="card border-0 shadow-sm">
//           <img src="${a.image}" alt="${escapeHtml(a.title)}" class="card-img-top rounded">
//           <div class="card-body p-2">
//             <h6 class="card-title small fw-semibold">${escapeHtml(a.title)}</h6>
//           </div>
//         </div>
//       </a>
//     `;
//     container.appendChild(card);
//   });
// }

// function escapeHtml(text) {
//   if (!text) return "";
//   return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
// }


// // index.js
// document.addEventListener("DOMContentLoaded", () => {
//   const homeNewsContainer = document.getElementById("homeNewsContainer");
//   const recommendedContainer = document.getElementById("recommendedContainer");
//   const carouselInner = document.getElementById("carouselInner");
//   const carouselIndicators = document.getElementById("carouselIndicators");
//    const newsGrid = document.getElementById("newsGrid");

//   fetch("news.json")
//     .then(res => res.json())
//     .then(data => {
//       // === 1️⃣ Populate Carousel with first 3 items ===
//       const topSlides = data.slice(0, 3);
//       carouselInner.innerHTML = "";
//       carouselIndicators.innerHTML = "";

//       topSlides.forEach((item, index) => {
//         const activeClass = index === 0 ? "active" : "";
//         carouselIndicators.innerHTML += `
//           <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="${index}" 
//             ${index === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Slide ${index + 1}">
//           </button>
//         `;

//         carouselInner.innerHTML += `
//           <div class="carousel-item ${activeClass}">
//             <img src="${item.image}" class="d-block w-100" alt="${escapeHtml(item.title)}" style="height:450px; object-fit:cover;">
//             <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
//               <h5>${escapeHtml(item.title)}</h5>
//               <p>${escapeHtml(item.description)}</p>
//               <a href="article.html?id=${item.id}" class="btn btn-warning btn-sm mt-2">Read More</a>
//             </div>
//           </div>
//         `;
//       });
     
//       // === 2️⃣ Home cards ===
//       const headlines = data.slice(0, 15);
//       headlines.forEach(item => {
//         const col = document.createElement("div");
//         col.className = "col-md-3 col-sm-6";
//         col.innerHTML = `
//           <div class="card h-100 shadow-sm">
//             <img src="${item.image}" alt="${escapeHtml(item.title)}" class="card-img-top">
//             <div class="card-body d-flex flex-column">
//               <h5 class="card-title">${escapeHtml(item.title)}</h5>
//               <p class="card-text text-muted-small">${escapeHtml(item.description)}</p>
//               <a href="article.html?id=${encodeURIComponent(item.id)}" class="btn btn-warning mt-auto btn-sm">Read More</a>
//             </div>
//           </div>
//         `;
//         homeNewsContainer.appendChild(col);
//       });

//       // === 3️⃣ Recommended Section ===
//       const rec = data.slice(0, 5);
//       renderRecommended(rec, recommendedContainer);
//     })
//     .catch(err => {
//       console.error(err);
//       homeNewsContainer.innerHTML = "<p class='text-danger'>Failed to load news.</p>";
//     });
// });

// function renderRecommended(articles, container) {
//   if (!container) return;
//   console.log(container);
  
//   container.innerHTML = "";
//   articles.forEach(a => {
//     const card = document.createElement("div");
//     card.className = "recommended-card";
//     card.innerHTML = `
//       <a href="article.html?id=${encodeURIComponent(a.id)}" class="text-decoration-none text-dark">
//         <div class="card border-0 shadow-sm">
//           <img src="${a.image}" alt="${escapeHtml(a.title)}" class="card-img-top rounded">
//           <div class="card-body p-2">
//             <h6 class="card-title small fw-semibold">${escapeHtml(a.title)}</h6>
//           </div>
//         </div>
//       </a>
//     `;
//     container.appendChild(card);
//   });
// }

// function escapeHtml(text) {
//   if (!text) return "";
//   return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
// }


document.addEventListener("DOMContentLoaded", () => {
  const homeNewsContainer = document.getElementById("homeNewsContainer");
  const recommendedContainer = document.getElementById("recommendedContainer");
  const carouselInner = document.getElementById("carouselInner");
  const carouselIndicators = document.getElementById("carouselIndicators");

  fetch("news.json")
    .then(res => res.json())
    .then(data => {
      // === Carousel (top 3 items)
      const topSlides = data.slice(0, 3);
      topSlides.forEach((item, index) => {
        const active = index === 0 ? "active" : "";
        carouselIndicators.innerHTML += `
          <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="${index}"
            ${index === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Slide ${index + 1}"></button>
        `;
        carouselInner.innerHTML += `
          <div class="carousel-item ${active}">
            <img src="${item.image}" class="d-block w-100" alt="${item.title}" style="height:450px; object-fit:cover;">
            <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
              <h5>${item.title}</h5>
              <p>${item.description}</p>
              <a href="article.html?id=${item.id}" class="btn btn-warning btn-sm mt-2">Read More</a>
            </div>
          </div>
        `;
      });

      // === Main news grid (first 12)
      const headlines = data.slice(0, 12);
      headlines.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-md-3 col-sm-6";
        col.innerHTML = `
          <div class="card h-100 shadow-sm">
            <div class="position-relative">
              <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height:200px; object-fit:cover;">
              <span class="badge bg-warning text-dark position-absolute top-0 end-0 m-2 px-3 py-2">${item.category}</span>
            </div>
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${item.title}</h5>
              <p class="card-text small text-muted">${item.description}</p>
              <a href="article.html?id=${item.id}" class="btn btn-warning btn-sm mt-auto">Read More</a>
            </div>
          </div>
        `;
        homeNewsContainer.appendChild(col);
      });

      // === Recommended (5 random)
      const rec = data.slice(-5);
      renderRecommended(rec, recommendedContainer);
    })
    .catch(err => {
      console.error(err);
      homeNewsContainer.innerHTML = "<p class='text-danger text-center'>Failed to load news.</p>";
    });
});


// === Recommended section renderer ===
function renderRecommended(articles, container) {
  if (!container) return;
  container.innerHTML = "";
  articles.forEach(a => {
    const card = document.createElement("div");
    card.className = "recommended-card";
    card.innerHTML = `
      <a href="article.html?id=${a.id}" class="text-decoration-none text-dark">
        <div class="card border-0 shadow-sm" style="width:200px;">
          <img src="${a.image}" alt="${a.title}" class="card-img-top rounded" style="height:120px; object-fit:cover;">
          <div class="card-body p-2">
            <h6 class="card-title small fw-semibold">${a.title}</h6>
          </div>
        </div>
      </a>
    `;
    container.appendChild(card);
  });
}


