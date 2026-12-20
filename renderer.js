/* ===================== THEME ===================== */
const THEMES = {
  pink:     'small steps every day',
  engineer: "trust me, i'm an engineer"
};
function setTheme(t) {
  document.body.dataset.theme = t;
  document.getElementById('title').textContent = THEMES[t];
  localStorage.setItem('theme', t);
}
document.getElementById('themeBtn').onclick = () => {
  const keys = Object.keys(THEMES);
  const i = keys.indexOf(document.body.dataset.theme);
  setTheme(keys[(i + 1) % keys.length]);
};
document.getElementById('closeBtn').onclick = () => window.close();

/* ===================== PAGES ===================== */
const ta = document.getElementById('text');
const pageLabel = document.getElementById('page');
let pages = JSON.parse(localStorage.getItem('pages') || 'null') || [''];
let cur = Number(localStorage.getItem('cur')) || 0;
if (cur >= pages.length) cur = 0;

function save() {
  pages[cur] = ta.value;
  localStorage.setItem('pages', JSON.stringify(pages));
  localStorage.setItem('cur', cur);
}
function render() {
  ta.value = pages[cur];
  pageLabel.textContent = `${cur + 1} / ${pages.length}`;
  localStorage.setItem('cur', cur);
}
function go(i) {
  save();
  cur = (i + pages.length) % pages.length;
  render();
}
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
document.getElementById('add').onclick = () => {
  save();
  pages.push('');
  cur = pages.length - 1;
  render(); save(); ta.focus();
};

// delete page: click twice to confirm
const delBtn = document.getElementById('del');
let delTimer = null;
delBtn.onclick = () => {
  if (!delTimer) {
    delBtn.textContent = 'sure?';
    delTimer = setTimeout(() => { delBtn.textContent = '🗑'; delTimer = null; }, 2500);
    return;
  }
  clearTimeout(delTimer); delTimer = null; delBtn.textContent = '🗑';
  pages.splice(cur, 1);
  if (pages.length === 0) pages = [''];
  if (cur >= pages.length) cur = pages.length - 1;
  render(); save();
};

/* ===================== TYPING ===================== */
// type /todo -> checkbox
ta.addEventListener('input', () => {
  if (ta.value.includes('/todo')) {
    const p = ta.selectionStart;
    ta.value = ta.value.replace('/todo', '☐ ');
    ta.selectionStart = ta.selectionEnd = Math.max(0, p - 3);
  }
  save();
});

// Enter on a todo line starts a new todo; Enter on an empty todo ends the list
ta.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const p = ta.selectionStart;
  const lineStart = ta.value.lastIndexOf('\n', p - 1) + 1;
  const line = ta.value.slice(lineStart, p);
  if (/^[☐☑] /.test(line)) {
    e.preventDefault();
    if (line.trim().length <= 1) ta.setRangeText('', lineStart, p, 'end');
    else ta.setRangeText('\n☐ ', p, p, 'end');
    save();
  }
});

// click a ☐ / ☑ to toggle it
ta.addEventListener('click', () => {
  const o = ta.selectionStart;
  if (o !== ta.selectionEnd) return;
  for (const i of [o - 1, o]) {
    const c = ta.value[i];
    if (c === '☐' || c === '☑') {
      ta.setRangeText(c === '☐' ? '☑' : '☐', i, i + 1, 'end');
      ta.selectionStart = ta.selectionEnd = o;
      save();
      break;
    }
  }
});

/* ===================== START ===================== */
const savedTheme = localStorage.getItem('theme');
setTheme(savedTheme in THEMES ? savedTheme : 'pink');
render();
