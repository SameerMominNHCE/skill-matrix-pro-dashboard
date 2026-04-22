# Skill Matrix Pro Dashboard

A modern, interactive team skill-mapping dashboard built with React, TypeScript, Vite, Tailwind CSS, and React Flow.

This app helps teams visualize who knows what, identify skill gaps, and explore team capability insights in a graph view.

## What this project does

- Maps people to skills using a graph.
- Tracks proficiency levels: Learning, Familiar, Expert.
- Filters by skill category and proficiency.
- Supports multiple graph layouts: Bipartite, Circular, Grid, Auto.
- Shows team insights and risk areas.
- Supports keyboard shortcuts for fast actions.
- Saves data and node positions in browser local storage.
- Exports the graph as a PNG image.

## Tech stack

- React 19
- TypeScript 5
- Vite 7
- Tailwind CSS 4
- React Flow (@xyflow/react)
- Zustand
- Framer Motion
- Sonner (toast notifications)

## Prerequisites

- Node.js 20 or newer (recommended)
- npm (comes with Node.js)

## Getting started

1. Install dependencies

    npm install

2. Start development server

    npm run dev

3. Open the local URL shown in the terminal (usually http://localhost:5173)

## Available scripts

- npm run dev: Start Vite development server.
- npm run build: Create production build.
- npm run preview: Preview the production build locally.

## How to use the dashboard

1. Add people, skills, and links from the top navigation.
2. Use the search box to quickly find people or skills.
3. Use left panel filters to narrow by category and proficiency.
4. Change graph layout from the left panel.
5. Click nodes to view detailed information in the right panel.
6. Use export button to download graph as PNG.

## Keyboard shortcuts

- N: Add person
- E: Add connection
- /: Focus search
- Esc: Deselect and close modals

## Data persistence

The app stores working data in browser local storage so your entries remain after refresh.

Storage keys used:

- skill-matrix-pro: People, skills, and connections.
- skill-matrix-positions: Manual node positions after dragging.

To reset all dashboard data, clear these keys in browser local storage.

## Project structure

- src/components: UI, graph nodes/edges, modals, and panels.
- src/store: Global state management with Zustand.
- src/data: Seed data, labels, and color mappings.
- src/utils: Graph layout helpers and utility functions.
- src/types: Shared TypeScript types.

## Build and deployment notes

This project includes a single-file build plugin (vite-plugin-singlefile).

For production:

1. Run:

    npm run build

2. Use the generated output from dist for deployment.

## Troubleshooting

- If dependencies fail to install, verify Node.js version is 20+.
- If the app does not update after edits, restart the dev server.
- If graph positions or data look stale, clear local storage keys listed above.

## Important note

This README adds documentation only. No existing app logic, styling, or configuration behavior is changed by adding this file.
