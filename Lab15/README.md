# Lab 15: Controlled Components

## Objectives

- Create a controlled component using useState hook for form inputs

## Changes Made

1. Added useState hook in ProjectForm to track editedProject state
2. Added handleChange function to update state on input changes
3. Changed inputs from defaultValue to value (controlled)
4. Added onChange handler to all form inputs
5. Handle different input types (text, number, checkbox)
6. onSave now sends the editedProject state

## Key Concepts

- Controlled components: React controls the form values via state
- Single handler for multiple inputs using name attribute
- Dynamic property updates using computed property names [name]

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Edit a project, modify values, and click Save
