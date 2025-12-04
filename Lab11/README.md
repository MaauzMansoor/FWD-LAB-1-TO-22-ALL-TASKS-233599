# Lab 11: Communicating from Child to Parent Component

## Objectives

- In a child component, accept a function as a prop and invoke it
- In a parent component, implement a function and pass it as a prop to a child component

## Changes Made

1. Added onEdit prop to ProjectCard with PropTypes validation
2. Updated handleEditClick to call onEdit(projectBeingEdited)
3. Added handleEdit function in ProjectList that logs to console
4. Passed handleEdit to ProjectCard as onEdit prop

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Click Edit button and check console for logged project
