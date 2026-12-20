const { app, BrowserWindow, screen } = require('electron');
const fs = require('fs');
const path = require('path');

const W = 372, H = 470;
const posFile = path.join(app.getPath('userData'), 'widget-pos.json');

// remembered position, only if it is still on a visible screen
function loadPos() {
  try {
    const p = JSON.parse(fs.readFileSync(posFile, 'utf8'));
    const ok = screen.getAllDisplays().some(({ workArea: a }) =>
      p.x >= a.x - 50 && p.y >= a.y - 20 && p.x < a.x + a.width - 50 && p.y < a.y + a.height - 50);
    return ok ? p : null;
  } catch (e) {
    return null;
  }
}
