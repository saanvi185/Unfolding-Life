// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Build text nodes safely (no raw HTML from the data file)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ---------- Videos ----------
const videoGrid = document.getElementById("video-grid");
if (VIDEOS.length === 0) {
  videoGrid.appendChild(
    el("p", "empty-note", "Videos coming soon. Add them in links.js and they'll appear here.")
  );
} else {
  VIDEOS.forEach((v) => {
    const card = el("article", "video-card");
    const frame = el("div", "frame");
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id);
    iframe.title = v.title;
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);
    card.appendChild(frame);
    card.appendChild(el("h3", "", v.title));
    videoGrid.appendChild(card);
  });
}

// ---------- Favorites ----------
const favGrid = document.getElementById("fav-grid");
const filterBar = document.getElementById("filters");
const categories = ["All", ...new Set(FAVORITES.map((f) => f.category))];
let activeCategory = "All";

function renderFavorites() {
  favGrid.innerHTML = "";
  FAVORITES.filter((f) => activeCategory === "All" || f.category === activeCategory).forEach((f) => {
    const card = el("article", "fav-card");

    const img = el("div", "fav-img");
    if (f.image) {
      const pic = document.createElement("img");
      pic.src = f.image;
      pic.alt = f.name;
      pic.loading = "lazy";
      img.appendChild(pic);
    } else {
      img.textContent = f.emoji || "💜";
    }
    card.appendChild(img);

    const body = el("div", "fav-body");
    body.appendChild(el("span", "fav-cat", f.category));
    body.appendChild(el("h3", "", f.name));
    body.appendChild(el("p", "", f.note));
    if (f.code) body.appendChild(el("div", "code", "Code: " + f.code));

    const btn = el("a", "btn btn-primary", "Shop this");
    btn.href = f.link;
    btn.target = "_blank";
    // sponsored = tells Google this is a paid/affiliate link
    btn.rel = "sponsored noopener noreferrer";
    body.appendChild(btn);

    card.appendChild(body);
    favGrid.appendChild(card);
  });
}

function renderFilters() {
  filterBar.innerHTML = "";
  if (categories.length <= 2) return; // no need for filters with one category
  categories.forEach((c) => {
    const chip = el("button", "chip" + (c === activeCategory ? " active" : ""), c);
    chip.type = "button";
    chip.addEventListener("click", () => {
      activeCategory = c;
      renderFilters();
      renderFavorites();
    });
    filterBar.appendChild(chip);
  });
}

renderFilters();
renderFavorites();
