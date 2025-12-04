# Lab 13: More Component Communication

## Objectives

- In a child component, accept a function as a prop and invoke it
- In a parent component, implement a function and pass it as a prop to a child component

## Changes Made

1. Added onCancel prop to ProjectForm with PropTypes
2. Cancel button now calls onCancel when clicked
3. Added cancelEditing function in ProjectList that resets state
4. Passed cancelEditing to ProjectForm as onCancel prop

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Click Edit button, then Cancel button to return to card view
