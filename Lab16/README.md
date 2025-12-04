# Lab 16: Form Validation

## Objectives

- Add client-side validation to the form
- Display validation error messages
- Prevent form submission when invalid

## Changes Made

1. Added errors state object with name, description, budget fields
2. Created validate function with validation rules:
   - Name is required
   - Name must be at least 3 characters
   - Description is required
   - Budget must be greater than $0
3. Created isValid function to check if form has no errors
4. Call validate on every input change
5. Display error messages conditionally below each input
6. Prevent form submission if validation fails
7. Added CSS styling for error messages

## Validation Rules

- Name: Required, minimum 3 characters
- Description: Required
- Budget: Must be greater than 0

## Steps to Run

1. Open terminal and navigate to `projectpilot` folder
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open http://localhost:5173 in your browser
5. Try to save with invalid data to see validation errors
