// ===== الحالة العامة =====
let state = {
  formation: "4-3-3",
  squad: {} // { slotIndex: playerId }
};
let activeSlot = null;

const pitchEl = document.getElementById("pitch");
const formationSelect = document.getElementById("formationSelect");
const teamRatingEl = document.getElementById("teamRating");
const modalBackdrop = document.getElementById("modalBackdrop");
const playerList = document.getElementById("playerList");
const modalSearch = document.getElementById("modalSearch");
const modalTitle = document.getElementById("modalTitle");
const shareMsg = document.getElementById("shareMsg");
const quickSearch = document.getElementById("quickSearch");

const posGroupOf = pos => ["GK"].includes(pos) ? "gk"
  : ["CB","LB","RB"].includes(pos) ? "def"
  : ["CDM","CM","CAM","LM","RM"].includes(pos) ? "mid" : "fwd";

function playerById(id){ return PLAYERS.find(p => p.id === id); }

// ===== بناء الملعب =====
function renderPitch(){
  pitchEl.querySelectorAll(".slot").forEach(s => s.remove());
  const layout = FORMATIONS[state.formation];
  layout.forEach((slot, i) => {
    const div = document.createElement("div");
    div.className = "slot";
    div.style.top = slot.top + "%";
    div.style.left = slot.left + "%";
    const pid = state.squad[i];
    const p = pid ? playerById(pid) : null;
    if(p){
      div.classList.add("filled", posGroupOf(p.pos));
      div.innerHTML = `<div class="card">
        <span class="card-rating">${p.rating}</span>
        <span class="card-pos">${p.pos}</span>
        <span class="card-name">${p.name}</span>
        <span class="card-club">${p.club}</span>
      </div>`;
    } else {
      div.classList.add("empty", posGroupOf(slot.code));
      div.innerHTML = `<div class="plus">+</div><span class="slot-pos">${slot.code}</span>`;
    }
    div.addEventListener("click", () => openModal(i, slot.code));
    pitchEl.appendChild(div);
  });
  updateRating();
}

function updateRating(){
  const ids = Object.values(state.squad).filter(Boolean);
  if(!ids.length){ teamRatingEl.textContent = "0"; return; }
  const avg = ids.map(playerById).reduce((s,p)=>s+p.rating,0) / ids.length;
  teamRatingEl.textContent = Math.round(avg);
}

// ===== نافذة اختيار اللاعب =====
function openModal(slotIndex, posCode){
  activeSlot = {slotIndex, posCode};
  modalTitle.textContent = `اختر لاعباً لمركز ${posCode}`;
  modalSearch.value = "";
  renderPlayerList("");
  modalBackdrop.classList.add("show");
  modalSearch.focus();
}
function closeModal(){ modalBackdrop.classList.remove("show"); activeSlot=null; }

function renderPlayerList(query){
  const group = POS_GROUPS[activeSlot.posCode] || [activeSlot.posCode];
  const usedIds = new Set(Object.values(state.squad));
  let list = PLAYERS.filter(p =>
    (p.name.includes(query) || p.club.includes(query))
  ).sort((a,b) => {
    const aMatch = group.includes(a.pos) ? 0 : 1;
    const bMatch = group.includes(b.pos) ? 0 : 1;
    if(aMatch !== bMatch) return aMatch - bMatch;
    return b.rating - a.rating;
  });
  playerList.innerHTML = list.map(p => `
    <div class="player-row ${usedIds.has(p.id)?'used':''}" data-id="${p.id}">
      <span class="pr-rating ${posGroupOf(p.pos)}">${p.rating}</span>
      <span class="pr-info"><b>${p.name}</b><small>${p.club} · ${p.pos}</small></span>
      ${usedIds.has(p.id) ? '<span class="pr-tag">في التشكيلة</span>' : ''}
    </div>`).join("") || `<p class="no-result">ماكانش نتيجة لهذا البحث</p>`;

  playerList.querySelectorAll(".player-row").forEach(row => {
    row.addEventListener("click", () => {
      const id = Number(row.dataset.id);
      state.squad[activeSlot.slotIndex] = id;
      closeModal();
      renderPitch();
    });
  });
}

modalSearch.addEventListener("input", e => renderPlayerList(e.target.value.trim()));
document.getElementById("closeModal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => { if(e.target === modalBackdrop) closeModal(); });

// ===== بحث سريع من الشريط الجانبي =====
quickSearch.addEventListener("input", () => {
  const q = quickSearch.value.trim();
  if(!q) return;
  const found = PLAYERS.find(p => p.name.includes(q));
  if(found){
    document.querySelectorAll(".slot").forEach(s => s.classList.remove("highlight"));
  }
});

// ===== تغيير التشكيلة =====
formationSelect.addEventListener("change", () => {
  state.formation = formationSelect.value;
  // محاولة الحفاظ على اللاعبين قدر الإمكان حسب نفس الترتيب
  renderPitch();
});

// ===== الحفظ / المشاركة / المسح =====
document.getElementById("saveBtn").addEventListener("click", () => {
  localStorage.setItem("utdz_team", JSON.stringify(state));
  shareMsg.textContent = "✅ تم حفظ التشكيلة في هذا المتصفح.";
  setTimeout(() => shareMsg.textContent = "", 2500);
});

document.getElementById("shareBtn").addEventListener("click", async () => {
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
  const url = `${location.origin}${location.pathname}#team=${encoded}`;
  try{
    await navigator.clipboard.writeText(url);
    shareMsg.textContent = "🔗 تم نسخ الرابط! شاركه مع أصحابك.";
  }catch(e){
    shareMsg.textContent = url;
  }
  setTimeout(() => shareMsg.textContent = "", 4000);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  if(confirm("متأكد تحب تمسح التشكيلة كاملة؟")){
    state.squad = {};
    renderPitch();
  }
});

// ===== تحميل عند فتح الصفحة =====
function loadFromHash(){
  const m = location.hash.match(/#team=(.+)/);
  if(!m) return false;
  try{
    const data = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    state = data;
    formationSelect.value = state.formation;
    return true;
  }catch(e){ return false; }
}
function loadFromStorage(){
  const raw = localStorage.getItem("utdz_team");
  if(!raw) return false;
  try{ state = JSON.parse(raw); formationSelect.value = state.formation; return true; }
  catch(e){ return false; }
}

if(!loadFromHash()) loadFromStorage();
renderPitch();
