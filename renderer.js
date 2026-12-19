/* ===================== THEME ===================== */
const THEMES = ['sky', 'scanner'];
function setTheme(t) {
  document.body.dataset.theme = t;
  localStorage.setItem('theme', t);
  drawPet();
}
document.getElementById('themeBtn').onclick = () => {
  const i = THEMES.indexOf(document.body.dataset.theme);
  setTheme(THEMES[(i + 1) % THEMES.length]);
};
document.getElementById('closeBtn').onclick = () => window.close();

/* ===================== PIXEL PET ===================== */
const GRID = [
  "....BBBBBBBB....",
  "..BBBBWWWWBBBB..",
  ".BBBBWPPPPWBBBB.",
  ".BBBBWPKKPWBBBB.",
  ".BBBBWPPPPWBBBB.",
  ".BBBBBWWWWBBBBB.",
  "..RRRRRRRRRRRR..",
  "..RRSSSSSSSSRR..",
  "...SSKSSSSKSS...",
  "...SSKSSSSKSS...",
  "...SSSSRRSSSS...",
  "....SSSSSSSS....",
  ".....SSSSSS.....",
  "....OOOOOOOO....",
  "...OOOOOOOOOO...",
  "...OO......OO..."
];
const PALETTES = {
  sky:     { B: '#5fc9e8', W: '#ffffff', P: '#ff7aa8', K: '#2a2140', R: '#e8574b', S: '#ffd9b0', O: '#8a63d2' },
  scanner: { B: '#00aa44', W: '#b6ffd2', P: '#00ff66', K: '#001a0a', R: '#007a33', S: '#66ffaa', O: '#00cc55' }
};
function drawPet() {
  const ctx = document.getElementById('pet').getContext('2d');
  const pal = PALETTES[document.body.dataset.theme];
  ctx.clearRect(0, 0, 16, 16);
  GRID.forEach((row, y) => [...row].forEach((c, x) => {
    if (c !== '.') { ctx.fillStyle = pal[c]; ctx.fillRect(x, y, 1, 1); }
  }));
}

/* ===================== WEATHER ===================== */
let tempC = null;
let unit = 'C';

function describe(code) {
  if (code === 0) return "It's clear sky today!";
  if (code <= 2) return "A few clouds floating by.";
  if (code === 3) return "Cloudy and calm.";
  if (code <= 48) return "Foggy, take it slow.";
  if (code <= 67) return "Rainy — grab an umbrella!";
  if (code <= 77) return "Snowy day!";
  if (code <= 82) return "Rain showers around.";
  return "Stormy, stay cozy!";
}
function showTemp() {
  if (tempC === null) return;
  const v = unit === 'C' ? tempC : tempC * 9 / 5 + 32;
  document.getElementById('temp').textContent = Math.round(v) + '°';
}
document.getElementById('cBtn').onclick = () => setUnit('C');
document.getElementById('fBtn').onclick = () => setUnit('F');
function setUnit(u) {
  unit = u;
  document.getElementById('cBtn').classList.toggle('on', u === 'C');
  document.getElementById('fBtn').classList.toggle('on', u === 'F');
  showTemp();
}
async function loadWeather() {
  try {
    const loc = await (await fetch('https://ipwho.is/')).json();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code`;
    const data = await (await fetch(url)).json();
    tempC = data.current.temperature_2m;
    document.getElementById('wmsg').textContent = describe(data.current.weather_code);
    showTemp();
  } catch (e) {
    document.getElementById('wmsg').textContent = "can't reach the sky (offline?)";
  }
}

/* ===================== STICKY NOTES ===================== */
const desk = document.getElementById('desk');
const trash = document.getElementById('trash');
let notes = JSON.parse(localStorage.getItem('notes') || 'null') || [
  { id: 1, x: 30, y: 20, text: '' },
  { id: 2, x: 250, y: 50, text: '' }
];
let zTop = 10;

function save() { localStorage.setItem('notes', JSON.stringify(notes)); }

function makeNote(n) {
  const el = document.createElement('div');
  el.className = 'note';
  el.style.left = n.x + 'px';
  el.style.top = n.y + 'px';
  el.style.zIndex = ++zTop;
  el.innerHTML = '<div class="grip"></div><div class="body" contenteditable="true" spellcheck="false"></div>';
  const body = el.querySelector('.body');
  body.textContent = n.text;

  // typing: /todo -> checkbox, save text
  body.addEventListener('input', () => {
    const s = getSelection();
    const node = s.anchorNode;
    if (node && node.nodeType === 3 && node.textContent.includes('/todo')) {
      node.textContent = node.textContent.replace('/todo', '☐ ');
      const r = document.createRange();
      r.setStart(node, node.textContent.length);
      r.collapse(true);
      s.removeAllRanges();
      s.addRange(r);
    }
    n.text = body.innerText;
    save();
  });

  // click a ☐ / ☑ to toggle it
  body.addEventListener('click', () => {
    const s = getSelection();
    if (!s.isCollapsed || !s.anchorNode || s.anchorNode.nodeType !== 3) return;
    const t = s.anchorNode.textContent, o = s.anchorOffset;
    for (const i of [o - 1, o]) {
      if (t[i] === '☐' || t[i] === '☑') {
        s.anchorNode.textContent = t.slice(0, i) + (t[i] === '☐' ? '☑' : '☐') + t.slice(i + 1);
        n.text = body.innerText; save();
        break;
      }
    }
  });

  // drag by the grip
  const grip = el.querySelector('.grip');
  grip.addEventListener('mousedown', (e) => {
    el.style.zIndex = ++zTop;
    const dx = e.clientX - el.offsetLeft - desk.getBoundingClientRect().left;
    const dy = e.clientY - el.offsetTop - desk.getBoundingClientRect().top;
    const move = (ev) => {
      const box = desk.getBoundingClientRect();
      n.x = ev.clientX - box.left - dx;
      n.y = ev.clientY - box.top - dy;
      el.style.left = n.x + 'px';
      el.style.top = n.y + 'px';
      trash.classList.toggle('hot', overTrash(el));
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      trash.classList.remove('hot');
      if (overTrash(el)) {
        notes = notes.filter((x) => x.id !== n.id);
        el.remove();
      }
      save();
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  });

  desk.appendChild(el);
}

function overTrash(el) {
  const a = el.getBoundingClientRect(), b = trash.getBoundingClientRect();
  return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
}

document.getElementById('addNote').onclick = () => {
  const n = { id: Date.now(), x: 60 + Math.random() * 200, y: 20 + Math.random() * 120, text: '' };
  notes.push(n); makeNote(n); save();
};

/* ===================== START ===================== */
setTheme(localStorage.getItem('theme') || 'sky');
notes.forEach(makeNote);
loadWeather();
setInterval(loadWeather, 15 * 60 * 1000);