# HESI A2 Interactive Practice App

A fully interactive HESI A2 exam prep tool built with **React + Vite**, covering Reading Comprehension, Anatomy & Physiology, and Math for Nurses.

---

## 📁 Project Structure

```
hesi-a2-app/
├── public/
│   └── favicon.svg          # Browser tab icon
├── src/
│   ├── main.jsx             # React entry point (mounts <App />)
│   └── App.jsx              # Full application (all questions + components)
├── index.html               # Vite HTML shell
├── package.json             # Scripts & dependencies
├── vite.config.js           # Vite config (base: "./" for GitHub Pages)
├── .gitignore
└── README.md
```

---

## 🚀 Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Start dev server
```bash
npm run dev
```
Opens at `http://localhost:5173`

---

## 🏗️ Build for Production

```bash
npm run build
```
Outputs to the `dist/` folder. Preview locally with:
```bash
npm run preview
```

---

## 🌐 Deploy to GitHub Pages

### One-time setup

**Step 1 — Push your code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: HESI A2 Practice App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hesi-a2-app.git
git push -u origin main
```

**Step 2 — Deploy to GitHub Pages**
```bash
npm run deploy
```
This runs `vite build` then pushes the `dist/` folder to the `gh-pages` branch automatically.

**Step 3 — Enable GitHub Pages in repo settings**
1. Go to your repo → **Settings** → **Pages**
2. Under *Branch*, select `gh-pages` → `/ (root)` → **Save**
3. Your app will be live at:
   ```
   https://YOUR_USERNAME.github.io/hesi-a2-app/
   ```

### Subsequent deploys
Every time you update the app, just run:
```bash
git add .
git commit -m "Update: description of change"
git push
npm run deploy
```

---

## ✨ Features

| Section | Questions | Timer |
|---|---|---|
| 📖 Reading Comprehension | 8 (2 excerpts × 4) | 120s read · 60s/Q |
| 🧬 Anatomy & Physiology | 30 | 60s/Q |
| 🔢 Math for Nurses | 5 | 60s/Q |

- **Study Mode** — instant answer feedback with rationale
- **Test Mode** — all results revealed at end
- **Manual timers** — Start / Pause / Reset per question
- **Floating calculator** — supports +, −, ×, ÷, %, backspace
- **Score summary** — per-question review after completion

---

## 🛠️ Tech Stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [gh-pages](https://github.com/tschaub/gh-pages) for deployment
- Zero external UI libraries — pure inline styles

---

*Built for LSC–North Harris Nursing students. © 2026*
