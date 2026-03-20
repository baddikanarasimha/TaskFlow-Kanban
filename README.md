# TaskFlow — Kanban Board

A fully functional Kanban board built with React.js, Context API, and CSS Modules. Supports drag-and-drop task management across multiple swim lanes with full session persistence.

## Features

- **Drag-and-drop** — move tasks across columns and reorder within columns using HTML5 Drag API
- **Add, edit, delete tasks** — inline quick-add per column + full modal editor with validation
- **Priority tagging** — Critical / High / Medium / Low with color-coded badges
- **Session persistence** — board state saved to localStorage, survives page refreshes
- **Global state via Context API** — single source of truth, no prop drilling across 12+ components
- **CSS Modules** — scoped styles per component, zero class name collisions
- **Progress tracking** — navbar shows total tasks, done count, and completion percentage

## Tech Stack

- React 18 + Vite
- React Context API + useReducer (global state management)
- CSS Modules (scoped, modular styling)
- HTML5 Drag and Drop API
- localStorage for persistence
- Inter font (Google Fonts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy on Vercel

```bash
npm run build
# Push to GitHub, then import repo on vercel.com — zero config needed
```

## Project Structure

```
src/
├── components/
│   ├── Column.jsx      # Stateful  — add-form state, drag-over indicator, dispatch calls
│   ├── TaskCard.jsx    # Stateless — renders single task card, all handlers via props
│   └── Modal.jsx       # Reusable  — edit/add modal with input validation
├── context/
│   └── BoardContext.jsx # Context + useReducer — global board state, localStorage sync
├── styles/
│   ├── global.css          # CSS variables, resets, base styles
│   ├── App.module.css      # Navbar + board layout
│   ├── Column.module.css   # Column scoped styles
│   ├── TaskCard.module.css # Card scoped styles
│   └── Modal.module.css    # Modal scoped styles
└── App.jsx                 # Root — wires Board + Modal, computes nav stats
```

## Architecture Decisions

- **Context API over Redux** — appropriate scale for this app; avoids boilerplate
- **useReducer** — all state transitions are explicit, predictable, and testable
- **CSS Modules** — preferred over inline styles or global classes for component isolation
- **Stateful vs Stateless split** — Column owns form/drag state; TaskCard is pure presentational
