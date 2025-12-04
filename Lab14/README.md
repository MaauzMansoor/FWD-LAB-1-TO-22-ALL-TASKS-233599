# Lab 14: Passing Props Through Multiple Levels

## Objectives

- Pass a function as a prop from grandparent to grandchild component (ProjectsPage → ProjectList → ProjectForm)

## Changes Made

1. Added projects state in ProjectsPage using useState
2. Created saveProject function in ProjectsPage to update projects
3. Passed onSave prop through ProjectList to ProjectForm
4. Added project prop to ProjectForm with default values
5. Added handleSubmit to ProjectForm that calls onSave

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Edit a project and click Save to see the update
