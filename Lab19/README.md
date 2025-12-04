# Lab 19: HTTP PUT for Updating Projects

## Objectives

- Add PUT method to projectAPI for updating projects
- Persist project changes to the backend
- Add saving indicator during updates

## Changes Made

1. Added put() method to projectAPI.js:
   - Uses PUT HTTP method
   - Sends JSON body with project data
   - Handles errors and converts response
2. Updated saveProject in ProjectsPage:
   - Now async function
   - Calls projectAPI.put() instead of local update
   - Added try/catch for error handling
3. Added saving state for loading indicator
4. Changes persist to db.json file

## API Methods Now Available

- get(page, limit) - GET /projects with pagination
- put(project) - PUT /projects/:id to update

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run api` in one terminal (starts API on port 4000)
4. Run `npm run dev` in another terminal
5. Open http://localhost:5173 in your browser
6. Edit a project and save - changes persist in db.json
