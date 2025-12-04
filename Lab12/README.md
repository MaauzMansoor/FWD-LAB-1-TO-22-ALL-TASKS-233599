# Lab 12: Hiding and Showing Components

## Objectives

- Add state to a component
- Hide and show a component

## Changes Made

1. Added useState hook to ProjectList for projectBeingEdited state
2. Conditionally render ProjectForm or ProjectCard based on state
3. When Edit is clicked, the card is replaced with the form

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Click Edit button - card will be replaced with form
