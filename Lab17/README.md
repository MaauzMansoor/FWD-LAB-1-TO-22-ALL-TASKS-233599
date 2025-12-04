# Lab 17: Setup Backend REST API

## Objectives

- Setup json-server as a mock REST API
- Create db.json with project data
- Configure npm script to run the API server

## Changes Made

1. Added json-server as devDependency
2. Created db.json with 12 projects
3. Added "api" script to package.json
4. Updated ProjectsPage to fetch from API
5. Added loading and error states
6. Used useEffect hook for data fetching

## API Endpoints (after running json-server)

- GET http://localhost:4000/projects - Get all projects
- GET http://localhost:4000/projects/:id - Get single project
- POST http://localhost:4000/projects - Create project
- PUT http://localhost:4000/projects/:id - Update project
- DELETE http://localhost:4000/projects/:id - Delete project

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run api` in one terminal (starts API on port 4000)
4. Run `npm run dev` in another terminal
5. Open http://localhost:5173 in your browser
