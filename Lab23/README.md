# Lab 23: Custom Hooks

## Objective

Move stateful logic out of components by creating Custom Hooks.

## Key Concepts

- Custom Hooks for reusable logic
- Extracting state management from components
- useProjects hook with loading, error, and saving states

## New Files

- `src/projects/projectHooks.js` - Custom hook with useProjects()

## Changes Made

1. Created `projectHooks.js` with `useProjects()` custom hook
2. The hook encapsulates:
   - projects state
   - loading state
   - error handling
   - currentPage for pagination
   - saving state
   - savingError state
   - saveProject function
3. Refactored `ProjectsPage.jsx` to use the custom hook

## How to Run

1. Install dependencies:

   ```bash
   cd projectpilot
   npm install
   ```

2. Start the API server (Terminal 1):

   ```bash
   npm run api
   ```

3. Start the development server (Terminal 2):

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser

## Custom Hook Pattern

```javascript
// projectHooks.js
export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  // ... more state

  useEffect(() => {
    // fetch logic
  }, [currentPage])

  const saveProject = (project) => {
    // save logic
  }

  return {
    projects,
    loading,
    error,
    saveProject,
    // ... more values
  }
}

// Usage in component
function ProjectsPage() {
  const { projects, loading, saveProject } = useProjects()
  // ... use the values
}
```

## Testing Tips

- The API has a 600ms delay to show loading states
- Shut down the API server to test error messages
- Edit a project to see the "Saving..." toast message

## Benefits of Custom Hooks

1. **Separation of Concerns** - Logic is separated from UI
2. **Reusability** - Hook can be used in multiple components
3. **Testability** - Logic can be tested independently
4. **Cleaner Components** - Components focus on rendering
