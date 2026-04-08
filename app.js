// Country codes
const COUNTRIES = [
  { name: "Afghanistan", dial: "+93" },
  { name: "Albania", dial: "+355" },
  { name: "Algeria", dial: "+213" },
  { name: "Argentina", dial: "+54" },
  { name: "Australia", dial: "+61" },
  { name: "Austria", dial: "+43" },
  { name: "Bahrain", dial: "+973" },
  { name: "Bangladesh", dial: "+880" },
  { name: "Belgium", dial: "+32" },
  { name: "Bolivia", dial: "+591" },
  { name: "Brazil", dial: "+55" },
  { name: "Canada", dial: "+1" },
  { name: "Chile", dial: "+56" },
  { name: "China", dial: "+86" },
  { name: "Colombia", dial: "+57" },
  { name: "Costa Rica", dial: "+506" },
  { name: "Cuba", dial: "+53" },
  { name: "Czech Republic", dial: "+420" },
  { name: "Denmark", dial: "+45" },
  { name: "Dominican Republic", dial: "+1-809" },
  { name: "Ecuador", dial: "+593" },
  { name: "Egypt", dial: "+20" },
  { name: "El Salvador", dial: "+503" },
  { name: "Ethiopia", dial: "+251" },
  { name: "Finland", dial: "+358" },
  { name: "France", dial: "+33" },
  { name: "Germany", dial: "+49" },
  { name: "Ghana", dial: "+233" },
  { name: "Greece", dial: "+30" },
  { name: "Guatemala", dial: "+502" },
  { name: "Honduras", dial: "+504" },
  { name: "Hong Kong", dial: "+852" },
  { name: "Hungary", dial: "+36" },
  { name: "India", dial: "+91" },
  { name: "Indonesia", dial: "+62" },
  { name: "Iran", dial: "+98" },
  { name: "Iraq", dial: "+964" },
  { name: "Ireland", dial: "+353" },
  { name: "Israel", dial: "+972" },
  { name: "Italy", dial: "+39" },
  { name: "Jamaica", dial: "+1-876" },
  { name: "Japan", dial: "+81" },
  { name: "Jordan", dial: "+962" },
  { name: "Kenya", dial: "+254" },
  { name: "Kuwait", dial: "+965" },
  { name: "Lebanon", dial: "+961" },
  { name: "Malaysia", dial: "+60" },
  { name: "Mexico", dial: "+52" },
  { name: "Morocco", dial: "+212" },
  { name: "Netherlands", dial: "+31" },
  { name: "New Zealand", dial: "+64" },
  { name: "Nicaragua", dial: "+505" },
  { name: "Nigeria", dial: "+234" },
  { name: "Norway", dial: "+47" },
  { name: "Pakistan", dial: "+92" },
  { name: "Panama", dial: "+507" },
  { name: "Paraguay", dial: "+595" },
  { name: "Peru", dial: "+51" },
  { name: "Philippines", dial: "+63" },
  { name: "Poland", dial: "+48" },
  { name: "Portugal", dial: "+351" },
  { name: "Puerto Rico", dial: "+1-787" },
  { name: "Qatar", dial: "+974" },
  { name: "Romania", dial: "+40" },
  { name: "Russia", dial: "+7" },
  { name: "Saudi Arabia", dial: "+966" },
  { name: "Senegal", dial: "+221" },
  { name: "Singapore", dial: "+65" },
  { name: "South Africa", dial: "+27" },
  { name: "South Korea", dial: "+82" },
  { name: "Spain", dial: "+34" },
  { name: "Sweden", dial: "+46" },
  { name: "Switzerland", dial: "+41" },
  { name: "Taiwan", dial: "+886" },
  { name: "Thailand", dial: "+66" },
  { name: "Turkey", dial: "+90" },
  { name: "Ukraine", dial: "+380" },
  { name: "United Arab Emirates", dial: "+971" },
  { name: "United Kingdom", dial: "+44" },
  { name: "United States", dial: "+1" },
  { name: "Uruguay", dial: "+598" },
  { name: "Venezuela", dial: "+58" },
  { name: "Vietnam", dial: "+84" },
];

const MAX_HISTORY = 15;

// DOM refs
const countrySearch = document.getElementById('country-search');
const countryDropdown = document.getElementById('country-dropdown');
const selectedDialCode = document.getElementById('selected-dial-code');
const phoneInput = document.getElementById('phone-input');
const messageInput = document.getElementById('message-input');
const openBtn = document.getElementById('open-btn');
const copyBtn = document.getElementById('copy-btn');
const historyList = document.getElementById('history-list');
const emptyHistory = document.getElementById('empty-history');
const clearHistoryBtn = document.getElementById('clear-history');
const toast = document.getElementById('toast');

let selectedCountry = COUNTRIES.find(c => c.name === 'United States');
let dropdownOpen = false;

// --- Country Dropdown ---
function renderDropdown(filter = '') {
  const filtered = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.dial.includes(filter)
  );
  countryDropdown.innerHTML = '';
  filtered.forEach(c => {
    const item = document.createElement('div');
    item.className = 'dropdown-item' + (c.dial === selectedCountry.dial && c.name === selectedCountry.name ? ' selected' : '');
    item.innerHTML = `<span class="dial-badge">${c.dial}</span><span>${c.name}</span>`;
    item.addEventListener('mousedown', () => selectCountry(c));
    countryDropdown.appendChild(item);
  });
}

function selectCountry(country) {
  selectedCountry = country;
  selectedDialCode.textContent = country.dial;
  countrySearch.value = `${country.dial} ${country.name}`;
  closeDropdown();
}

function openDropdown() {
  dropdownOpen = true;
  countrySearch.value = '';
  countryDropdown.classList.add('open');
  renderDropdown('');
}

function closeDropdown() {
  dropdownOpen = false;
  countryDropdown.classList.remove('open');
  countrySearch.value = `${selectedCountry.dial} ${selectedCountry.name}`;
}

countrySearch.addEventListener('focus', openDropdown);
countrySearch.addEventListener('blur', () => setTimeout(closeDropdown, 150));
countrySearch.addEventListener('input', () => renderDropdown(countrySearch.value));

// Init dropdown display
countrySearch.value = `${selectedCountry.dial} ${selectedCountry.name}`;
selectedDialCode.textContent = selectedCountry.dial;

// --- Build WhatsApp URL ---
function buildUrl() {
  const raw = phoneInput.value.replace(/\D/g, '');
  if (!raw) return null;
  const fullNumber = selectedCountry.dial.replace(/\D/g, '') + raw;
  const msg = messageInput.value.trim();
  let url = `https://wa.me/${fullNumber}`;
  if (msg) url += `?text=${encodeURIComponent(msg)}`;
  return { url, fullNumber, country: selectedCountry.name, dial: selectedCountry.dial };
}

// --- Open WhatsApp ---
openBtn.addEventListener('click', () => {
  const result = buildUrl();
  if (!result) {
    showToast('Ingresa un número válido', 'error');
    phoneInput.focus();
    return;
  }
  saveToHistory(result);
  window.open(result.url, '_blank');
});

// --- Copy URL ---
copyBtn.addEventListener('click', () => {
  const result = buildUrl();
  if (!result) {
    showToast('Ingresa un número válido', 'error');
    phoneInput.focus();
    return;
  }
  navigator.clipboard.writeText(result.url).then(() => {
    showToast('Link copiado al portapapeles');
    saveToHistory(result);
  });
});

// --- Phone input: only digits ---
phoneInput.addEventListener('input', () => {
  phoneInput.value = phoneInput.value.replace(/[^\d\s\-()]/g, '');
});

phoneInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') openBtn.click();
});

// --- History ---
function getHistory() {
  try { return JSON.parse(localStorage.getItem('whatslink_history') || '[]'); }
  catch { return []; }
}

function saveToHistory({ url, fullNumber, country, dial }) {
  let history = getHistory();
  // Remove duplicate
  history = history.filter(h => h.fullNumber !== fullNumber);
  history.unshift({ url, fullNumber, country, dial, ts: Date.now() });
  if (history.length > MAX_HISTORY) history = history.slice(0, MAX_HISTORY);
  localStorage.setItem('whatslink_history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = getHistory();
  if (history.length === 0) {
    emptyHistory.style.display = 'block';
    historyList.innerHTML = '';
    return;
  }
  emptyHistory.style.display = 'none';
  historyList.innerHTML = '';
  history.forEach(item => {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `
      <div class="history-info">
        <span class="history-number">+${item.fullNumber}</span>
        <span class="history-country">${item.country}</span>
      </div>
      <div class="history-actions">
        <button class="hist-btn open" title="Abrir WhatsApp" aria-label="Abrir">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/><path d="M10 8h4v8h-4z" fill="none"/><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button class="hist-btn copy" title="Copiar link" aria-label="Copiar">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
        </button>
        <button class="hist-btn delete" title="Eliminar" aria-label="Eliminar">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
        </button>
      </div>
    `;
    li.querySelector('.open').addEventListener('click', () => window.open(item.url, '_blank'));
    li.querySelector('.copy').addEventListener('click', () => {
      navigator.clipboard.writeText(item.url).then(() => showToast('Link copiado'));
    });
    li.querySelector('.delete').addEventListener('click', () => {
      removeFromHistory(item.fullNumber);
    });
    historyList.appendChild(li);
  });
}

function removeFromHistory(fullNumber) {
  let history = getHistory().filter(h => h.fullNumber !== fullNumber);
  localStorage.setItem('whatslink_history', JSON.stringify(history));
  renderHistory();
}

clearHistoryBtn.addEventListener('click', () => {
  if (getHistory().length === 0) return;
  localStorage.removeItem('whatslink_history');
  renderHistory();
  showToast('Historial eliminado');
});

// --- Toast ---
let toastTimer;
function showToast(msg, type = 'success') {
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.className = 'toast', 2500);
}

// --- Service Worker ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// Init
renderDropdown();
renderHistory();
