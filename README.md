# 🌸 Desktop Widget

A small, pink, paper-note widget that lives on your desktop. Built with Electron, HTML, CSS and vanilla JavaScript.

> Part of my vibe-coding projects, inspired by a desktop-widget idea from an Instagram post.

## ✨ Features

- **Torn-paper notepad** with a pink clip and a silver star, and you type right on the lines
- **Multiple pages**: flip with ‹ ›, add a page with **＋ page**, delete with 🗑 (click twice to confirm)
- **Checklists**: type `/todo` to get a ☐, click it to tick it, and press Enter to add the next item
- **Two themes**, switched with 🎨:
  - **Pink**: soft pink with maroon handwriting, "small steps every day"
  - **Engineer**: black with neon pink, "trust me, i'm an engineer"
- **Drag it anywhere**: hold the left mouse button on any empty part of the widget and move it
- **Remembers** your notes, theme and screen position between launches
- Small, frameless and transparent, with no weather or other clutter

## 🚀 Getting started

You need [Node.js](https://nodejs.org) (LTS) and [Git](https://git-scm.com).

```bash
git clone https://github.com/YOURNAME/desktop-widget.git
cd desktop-widget
npm install
npm start
```

The widget appears in the bottom-right corner of your screen.

## 🖱️ How to use

| Action | How |
|---|---|
| Move the widget | Drag any empty part of it |
| Write a note | Click the paper and type |
| Start a checklist | Type `/todo` |
| Tick or untick an item | Click the ☐ / ☑ |
| New page | Click **＋ page** |
| Switch pages | Click ‹ or › |
| Delete a page | Click 🗑, then click it again |
| Change theme | Click 🎨 |
| Close | Click ✕ |

## 📁 Project structure

```
desktop-widget/
├── assets/
│   └── note.png      # the paper note image
├── index.html        # layout
├── style.css         # themes and styling
├── renderer.js       # pages, checklists, theme logic
├── main.js           # Electron window (size, transparency, saved position)
├── package.json
└── start-widget.bat  # optional Windows launcher
```

## 🎨 Customising

- **Colors and fonts**: edit the two theme blocks at the top of `style.css`.
- **Add a theme**: add a `body[data-theme="name"]` block in `style.css`, then add the name and its title text to `THEMES` in `renderer.js`.
- **Size**: change `W` and `H` in `main.js`, and the `.note` size in `style.css`.

## 🛠️ Troubleshooting (Windows)

- **`npm` says scripts are disabled**: run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in PowerShell.
- **`Electron failed to install correctly`**: delete `node_modules/electron`, run `npm install electron --save-dev` again, and if the download keeps failing, use a mobile hotspot or the Electron mirror.
- **Windows blocks the `.bat` file (Smart App Control)**: make a Desktop shortcut that runs `cmd.exe /k "cd /d C:\path\to\desktop-widget && npm start"` instead.
- **Blank paper or a broken image icon**: check that `assets/note.png` exists.

## 🧰 Built with

[Electron](https://www.electronjs.org/), HTML, CSS and JavaScript.

## 📄 License

MIT

