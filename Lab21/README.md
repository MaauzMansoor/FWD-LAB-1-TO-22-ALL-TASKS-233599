# Lab 21: Route Parameters

## Objectives

- Add route with parameter for project details
- Use useParams hook to get route parameter
- Create ProjectPage and ProjectDetail components

## Changes Made

1. Added find(id) method to projectAPI
2. Created ProjectPage component:
   - Uses useParams to get id from URL
   - Fetches single project from API
   - Handles loading and error states
3. Created ProjectDetail component to display project info
4. Added route "/projects/:id" in App.jsx
5. Updated ProjectCard to link to project detail page

## Key React Router Concepts

- Route parameters: `/projects/:id`
- useParams hook: Access route parameters
- Link component: Navigate to dynamic routes

## API Methods Now Available

- get(page, limit) - GET /projects with pagination
- find(id) - GET /projects/:id for single project
- put(project) - PUT /projects/:id to update

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run api` in one terminal (starts API on port 4000)
4. Run `npm run dev` in another terminal
5. Open http://localhost:5173 in your browser
6. Click on a project name to see details
