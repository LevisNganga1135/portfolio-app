# Portfolio App

A React-based portfolio application for showcasing projects with search, add, and delete functionality.

## Features

- Browse projects displayed as interactive cards
- Search projects by title in real time
- Click a card to expand and view more details
- Click the project image to view it in fullscreen
- Add new projects via a form
- Delete projects you no longer want
- Projects persist across page refreshes using localStorage
- Reset to default projects at any time

## Tech Stack

- React
- Vite
- CSS

## Getting Started

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Project Structure

```
src/
├── assets/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectList.jsx
│   └── ProjectForm.jsx
└── App.jsx
```