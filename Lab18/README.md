# Lab 18: HTTP GET with API Layer and Pagination

## Objectives

- Create a dedicated API layer (projectAPI.js)
- Implement proper error handling with status codes
- Add pagination to load more projects

## Changes Made

1. Created projectAPI.js with:
   - baseUrl configuration
   - translateStatusToErrorMessage for HTTP errors
   - checkStatus to validate responses
   - parseJSON helper
   - convertToProjectModels/Model for data transformation
   - get() method with pagination support
2. Updated ProjectsPage to use projectAPI
3. Added currentPage state for pagination
4. Added "More..." button to load additional pages
5. Append new projects to existing list on pagination

## API Layer Benefits

- Centralized HTTP logic
- Consistent error handling
- Data transformation in one place
- Easy to mock for testing

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run api` in one terminal (starts API on port 4000)
4. Run `npm run dev` in another terminal
5. Open http://localhost:5173 in your browser
6. Click "More..." to load additional projects
