# Movie Watchlist

A simple Movie Watchlist application built with React, TypeScript, and Tailwind CSS.

## Features

* Displays an initial list of movies loaded from a local JSON file (`src/data/movies.json`)
* Adds new movies with empty-input validation and dynamic numeric IDs (`prev.length + 1`)
* Deletes movies from the list
* Automatically updates the browser tab title based on the total number of movies

## React Hooks

All core logic lives in `src/components/Movies.tsx` and uses two hooks:

* **`useState`**: Manages the list of movies (`movies`) and the current value of the text input (`title`).
* **`useEffect`**: Automatically updates `document.title` (e.g., `Movies (3)`) whenever the movie list changes.

## Project Structure

```text
public/
└── favicon.jpg
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   └── Movies.tsx
├── data/
│   └── movies.json
├── App.tsx
├── index.css
└── main.tsx

Tech Stack
-React
-TypeScript
-Tailwind CSS
-Vite

Getting Started
-npm install
-npm run dev