<div align="center">

<img src="https://img.shields.io/badge/version-1.0-4ECDC4?style=for-the-badge" />
<img src="https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
<img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/Responsive-Mobile--First-5CE07A?style=for-the-badge" />
<img src="https://img.shields.io/badge/No_Dependencies-Vanilla-C9A84C?style=for-the-badge" />

</div>

<br/>

<div align="center">

```
███████╗██╗███╗   ██╗██╗   ██╗██╗███████╗██╗    ██╗
██╔════╝██║████╗  ██║██║   ██║██║██╔════╝██║    ██║
█████╗  ██║██╔██╗ ██║██║   ██║██║█████╗  ██║ █╗ ██║
██╔══╝  ██║██║╚██╗██║╚██╗ ██╔╝██║██╔══╝  ██║███╗██║
██║     ██║██║ ╚████║ ╚████╔╝ ██║███████╗╚███╔███╔╝
╚═╝     ╚═╝╚═╝  ╚═══╝  ╚═══╝  ╚═╝╚══════╝ ╚══╝╚══╝
```

### 💸 Personal Finance Dashboard UI

**A fully responsive, zero-dependency personal finance dashboard** — featuring live expense tracking, budget ring indicators, category analytics, and a dark-luxury design system built in pure HTML, CSS & JavaScript.

*Built by [Dhruv Jain](https://github.com/NiceCoder69100971)*

[![Live Repo](https://img.shields.io/badge/GitHub-finview__frontend__-181717?style=flat-square&logo=github)](https://github.com/NiceCoder69100971/finview_frontend_)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-dhruvjain1824-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/dhruvjain1824)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Preview](#-live-preview)
- [Key Features](#-key-features)
- [Pages & Modules](#-pages--modules)
- [Tech Stack](#-tech-stack)
- [Design System](#-design-system)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Responsive Breakpoints](#-responsive-breakpoints)
- [Author](#-author)

---

## 🧠 Overview

**FinView** is a personal finance dashboard UI built entirely in vanilla HTML, CSS, and JavaScript — no frameworks, no libraries, no build tools. Just open `index.html` in a browser and it works.

The project was designed around three core principles:

- **Zero dependencies** — pure HTML5, CSS3, and ES6+. Ships instantly, runs anywhere.
- **Real interactivity** — add expenses, delete them, filter by category, navigate months, and watch every chart update live.
- **Production-grade design** — dark luxury aesthetic with custom color tokens, DM Mono + Syne typography, smooth animations, and pixel-precise responsive layouts.

Data persists across sessions via `localStorage` — no backend needed.

---

## 🚀 Live Preview

> **To run locally:** Download the repo, open `index.html` in any modern browser. That's it — no `npm install`, no server, no config.

```bash
git clone https://github.com/NiceCoder69100971/finview_frontend_.git
cd finview_frontend_
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📊 **Live KPI Cards** | Monthly income, total spent, savings, and transaction count — all update in real time |
| ➕ **Add Expense Modal** | Animated modal with form validation, shake feedback on bad input |
| 🗑️ **Delete Transactions** | Remove any transaction with a single click |
| 🍩 **Animated Donut Chart** | Category breakdown rendered in Canvas with smooth draw animation |
| 📈 **6-Month Trend Line** | Bezier curve area chart showing spending trajectory over last 6 months |
| ⭕ **Budget Ring Indicators** | Per-category ring gauges showing % of monthly budget consumed |
| 🔥 **Spending Heatmap** | Day-by-day spend intensity grid for the current month |
| 📅 **Month Navigation** | Prev/next arrows to browse and compare any past month |
| 🔍 **Search & Filter** | Full-text search across all transactions + category filter buttons |
| 💾 **localStorage Persistence** | All data survives page refreshes — no backend required |
| 📱 **Fully Responsive** | Mobile-first layout — seamless across 320px to 1920px |
| 🌙 **Dark Luxury Theme** | Gold · Teal · Cream on near-black — custom CSS design tokens throughout |

---

## 📄 Pages & Modules

FinView is organised into 4 pages, all rendered client-side with zero page reloads.

### ◈ Dashboard
The main overview page — everything you need at a glance.

| Component | Description |
|---|---|
| **KPI Row** | 4 cards — Income (₹50,000 base), Total Spent, Savings, Transaction Count. Each has a colored top accent, live values, and an animated progress bar |
| **Category Donut** | Canvas-drawn animated donut chart of current month's spending by category, with a live legend showing each category's rupee amount |
| **6-Month Trend** | Bezier-smooth area line chart pulling the last 6 months of transaction data. Auto-redraws on resize |
| **Recent Transactions** | Scrollable list of current month's transactions with category emoji, date, amount, delete button, and category filter tabs |

### ◉ Expenses
Full transaction history across all months.

| Component | Description |
|---|---|
| **Search Bar** | Live full-text search — filters by description or category as you type |
| **All Transactions** | Complete unfiltered list with the same card layout — emoji, category, date, amount, delete |

### ◎ Budget
Monthly budget health per category.

| Component | Description |
|---|---|
| **Budget Cards** | One card per category (Food, Transport, Entertainment, Shopping, Health, Education, Utilities, Other) |
| **Ring Gauges** | Canvas-drawn ring indicator showing % of budget limit consumed. Turns amber at 65%, red at 90% |
| **Limits** | Pre-set monthly limits: Food ₹8,000 · Transport ₹3,000 · Entertainment ₹4,000 · Shopping ₹6,000 · Health ₹2,000 · Education ₹3,000 · Utilities ₹2,500 · Other ₹2,000 |

### ◫ Analytics
Deep-dive visualisation page.

| Component | Description |
|---|---|
| **Day-of-Week Bar Chart** | All-time spend aggregated by day of week (Sun–Sat) — reveals spending patterns |
| **Top Categories Bar** | Horizontal bar chart of current month's top 6 categories by spend |
| **Daily Heatmap** | 35-cell grid (5×7) showing spend intensity by day of month — deeper gold = more spent |

---

## 🛠 Tech Stack

```
Structure     HTML5 — semantic layout, accessible markup
Styling       CSS3 — Custom Properties, Flexbox, CSS Grid, @media queries
Logic         Vanilla JavaScript (ES6+) — no frameworks, no jQuery
Charts        HTML5 Canvas API — custom-drawn donut, line, bar, ring, heatmap
Persistence   Web Storage API (localStorage)
Fonts         Google Fonts — Syne (display) + DM Mono (data/numbers)
Build Tools   None — zero config, zero dependencies
```

### Why vanilla?

> This project is a deliberate showcase of what raw HTML/CSS/JS can produce without leaning on React, Vue, or any charting library. Every chart is drawn from scratch on Canvas. Every animation is pure CSS or `requestAnimationFrame`. The output is a sub-20KB codebase that loads instantly.

---

## 🎨 Design System

FinView uses a strict CSS custom properties token system — every color, spacing unit, and radius is defined once and reused everywhere.

### Color Tokens

| Token | Value | Used For |
|---|---|---|
| `--gold` | `#C9A84C` | Primary accent, KPI values, chart highlights |
| `--teal` | `#4ECDC4` | Income, secondary charts, active states |
| `--green` | `#5CE07A` | Savings, success states |
| `--red` | `#E05C5C` | Spent, danger, delete hover |
| `--purple` | `#9B72E8` | Entertainment category, chart accents |
| `--bg` | `#0A0A0F` | Base background |
| `--bg2` | `#111118` | Card backgrounds, sidebar |
| `--bg3` | `#18181F` | Input fields, hover states |
| `--text` | `#F0ECE4` | Primary text — warm off-white |
| `--muted` | `#6E6E82` | Labels, subtitles, axes |

### Typography

| Role | Font | Weight |
|---|---|---|
| Headings & UI | Syne | 600, 700, 800 |
| Numbers & Data | DM Mono | 300, 400, 500 |

### Component Principles

- **Cards** — `--bg2` background, 1px `--border` border, `14px` radius, `22px` padding
- **Accent Lines** — 2px colored top border per KPI card type
- **Animations** — `fadeIn` on page switch, `slideIn` on transaction insert, `requestAnimationFrame` on all Canvas charts
- **States** — every interactive element has hover, active, and focus states

---

## ⚡ Getting Started

### No installation required

```bash
# 1. Clone the repository
git clone https://github.com/NiceCoder69100971/finview_frontend_.git

# 2. Enter the folder
cd finview_frontend_

# 3. Open in browser
open index.html
```

That's the entire setup. The project has zero npm dependencies, zero build steps.

### Customising the income baseline

In `app.js`, line 5:

```javascript
const INCOME = 50000;   // change this to your monthly income in ₹
```

### Customising budget limits

In `app.js`, the `BUDGETS` object:

```javascript
const BUDGETS = {
  Food:          { limit: 8000,  emoji: '🍔', color: '#c9a84c' },
  Transport:     { limit: 3000,  emoji: '🚌', color: '#4ecdc4' },
  // ... edit any limit here
};
```

### Clearing all data

Open browser DevTools → Application → Local Storage → delete the `fv_txns` key, then refresh.

---

## 🗂 Project Structure

```
finview_frontend_/
│
├── index.html      # Full page structure — sidebar, 4 pages, modal, all sections
├── style.css       # Complete design system — tokens, components, layout, responsive
├── app.js          # All logic — state, charts, event handling, localStorage
└── README.md       # You are here
```

### File responsibilities

**`index.html`** — Semantic HTML structure. Sidebar with nav, topbar with month selector and add button, 4 page containers (dashboard, expenses, budget, analytics), and the add-expense modal. No inline styles. No inline scripts.

**`style.css`** — ~500 lines. CSS custom properties at root. Layout via CSS Grid and Flexbox. All components (cards, KPIs, modal, transactions, budget rings, heatmap). Three responsive breakpoints. Scroll, hover, focus, and active states throughout.

**`app.js`** — ~400 lines. State management via a `transactions` array synced to localStorage. All chart rendering via the Canvas 2D API. Event delegation for dynamic elements. Page routing without any router library. Month navigation, filtering, search, form validation, and animation loops.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|---|---|
| `> 1100px` | Full layout — sidebar + 4-column KPI grid + 2-column mid section |
| `820px – 1100px` | KPI grid collapses to 2 columns · Donut and trend stack vertically |
| `< 820px` | Sidebar becomes a slide-in drawer (hamburger menu) · Full-width pages |
| `< 480px` | KPI cards 2-column · Topbar simplified · Category filter tabs hidden |

All charts auto-rerender on window resize via a `resize` event listener.

---

## 📈 Pre-loaded Demo Data

On first load (empty localStorage), FinView seeds 15 realistic transactions for the current month so the dashboard isn't empty:

| # | Description | Category | Amount |
|---|---|---|---|
| 1 | Lunch at Cafe Coffee Day | Food | ₹380 |
| 2 | Metro card recharge | Transport | ₹500 |
| 3 | Netflix subscription | Entertainment | ₹649 |
| 4 | Grocery — Big Bazaar | Food | ₹1,240 |
| 5 | Amazon — Stationery | Shopping | ₹870 |
| 6 | Pharmacy | Health | ₹320 |
| 7 | Electricity bill | Utilities | ₹1,100 |
| 8 | Udemy course | Education | ₹499 |
| 9 | Dominos pizza | Food | ₹560 |
| 10 | Ola cab | Transport | ₹180 |
| 11 | Swiggy Instamart | Food | ₹450 |
| 12 | Movie ticket — PVR | Entertainment | ₹400 |
| 13 | Books — Flipkart | Shopping | ₹650 |
| 14 | Gym membership | Health | ₹800 |
| 15 | Miscellaneous | Other | ₹300 |

---

## 👨‍💻 Author

<table>
  <tr>
    <td align="center">
      <b>Dhruv Jain</b><br/>
      B.Tech CSE (AI & DS) · BML Munjal University · 2027<br/>
      <a href="https://github.com/NiceCoder69100971">GitHub</a> · <a href="https://www.linkedin.com/in/dhruvjain1824">LinkedIn</a>
    </td>
  </tr>
</table>

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).

---

<div align="center">

**⭐ If FinView impressed you, a star on the repo goes a long way.**

*Built with pure HTML, CSS & JS — no frameworks were harmed in the making of this dashboard.*

</div>
