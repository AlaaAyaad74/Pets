# AI prompts used for this project

Short log of prompts that shaped this codebase. Edit or extend as you like.

## Project setup and stack

- Scaffold a Vite + React + TypeScript app. Use React Router for routes, TanStack Query for server state, axios for HTTP, and styled-components for styling.

## Data and API

- Add a pets API client and a hook that fetches a paginated list with loading, error, and empty states.
- Centralize the QueryClient setup and wire it in `main.tsx`.

## Routing and layout

- Create a root route that loads pets data, shows a skeleton while loading, and renders nested routes for gallery and pet detail.
- Add a 404 page and an about page. Use an app shell layout with navigation.

## Gallery and UI

- Build a gallery page with a responsive grid, pagination controls, and filters or controls as needed.
- Use a selection context so the user can pick items (e.g. for bulk actions or highlighting) without prop-drilling everywhere.

## Root route fallback / UX

- Make folder name it common and add two files on it one for this `@src/pages/root-route/RootRouteFallback.tsx:5-15` and one for this `@src/pages/root-route/RootRouteFallback.tsx:17-25`

## Docs / meta

- Make file name it `AIPROMPTS.md` in root and add on it some prompets i used it to do this projects
