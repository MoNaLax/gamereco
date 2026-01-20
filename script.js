// ===== Dropdown =====
const dropdown = document.querySelector(".dropdown");
const btn = document.getElementById("dropdownBtn");
const menu = document.getElementById("dropdownMenu");

// เก็บค่าหมวดที่เลือกไว้ตรงนี้
let selectedGenre = "ALL";

// ===== Search =====
const searchInput = document.getElementById("searchInput");

// ===== Utils =====
function starFrom5(score) {
  const s = Math.round(score);
  return "⭐".repeat(s) + "☆".repeat(5 - s);
}

// ===== Render =====
const grid = document.getElementById("gamesGrid");

function renderGames(list) {
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666; font-size: 1.2rem;">ไม่พบเกมที่คุณค้นหา</div>`;
    return;
  }

  grid.innerHTML = list.map(g => `
    <a class="card" href="detail.html?id=${g.id}">
      <img src="${g.image}">
      <div class="card-body">
        <h3>${g.title}</h3>
        <p class="meta">${g.genre} • ${g.platform}</p>
        <p class="rating">${starFrom5(g.rating)} ${g.rating} / 5</p>
      </div>
    </a>
  `).join("");
}


// ===== Filter =====
function applyFilters() {
  let list = [...games];

  const q = (searchInput?.value || "").toLowerCase().trim();
  const g = selectedGenre;

  if (g !== "ALL") list = list.filter(x => x.genre === g);
  if (q) list = list.filter(x => x.title.toLowerCase().includes(q));

  renderGames(list);
}

// ===== Dropdown Events =====
if (btn && dropdown && menu) {
  btn.addEventListener("click", () => {
    dropdown.classList.toggle("open");
  });

  menu.querySelectorAll("div").forEach(item => {
    item.addEventListener("click", () => {
      selectedGenre = item.dataset.value || "ALL";

      // เปลี่ยนข้อความบนปุ่ม (กันช่องว่าง/พัง)
      btn.childNodes[0].nodeValue = item.textContent + " ";

      dropdown.classList.remove("open");
      applyFilters();
    });
  });

  document.addEventListener("click", e => {
    if (!dropdown.contains(e.target)) dropdown.classList.remove("open");
  });
}

// ===== รับ genre จาก URL (?genre=FPS) =====
const params = new URLSearchParams(window.location.search);
const urlGenre = params.get("genre");
if (urlGenre) {
  selectedGenre = urlGenre;
  if (btn) btn.childNodes[0].nodeValue = urlGenre + " ";
}

// ===== Search Event =====
if (searchInput) searchInput.addEventListener("input", applyFilters);

// ===== First Render =====
applyFilters();
