const translations = {
  en: {
    latest_headlines: "Latest Headlines",
    recommended: "Recommended For You",
    footer_text: "© 2025 SportsVibes",
  },

  ta: {
    latest_headlines: "சமீபத்திய செய்திகள்",
    recommended: "உங்களுக்கு பரிந்துரைக்கப்படுகிறது",
    footer_text: "© 2025 ஸ்போர்ட்ஸ் வைப்ஸ்",
  }
};


// Change language function
function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    let key = el.getAttribute("data-i18n");
    el.textContent = translations[lang][key] || key;
  });

  localStorage.setItem("site-language", lang);
}


// Load saved language
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("site-language") || "en";
  applyLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });
});
