# Lab 20: React Router with Navigation

## Objectives

- Add react-router-dom for client-side routing
- Create HomePage component
- Add navigation header with links

## Changes Made

1. Added react-router-dom dependency
2. Created HomePage component in home/HomePage.jsx
3. Updated App.jsx with:
   - BrowserRouter for routing
   - Header with navigation links (NavLink)
   - Routes with Home and Projects pages
4. Added header styling in index.css

## Route Configuration

- "/" - HomePage
- "/projects" - ProjectsPage

## Key Components Used

- BrowserRouter (Router) - Wraps the app for routing
- Routes - Container for Route components
- Route - Maps path to component
- NavLink - Navigation link with active styling

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run api` in one terminal (starts API on port 4000)
4. Run `npm run dev` in another terminal
5. Open http://localhost:5173 in your browser
6. Click Home and Projects links to navigate
