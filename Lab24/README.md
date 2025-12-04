# Lab 24: React Query Refactor

## Objective

Refactor the application to use React Query (TanStack Query) for server state management.

## Key Concepts

- React Query (TanStack Query v5)
- useQuery for data fetching
- useMutation for data updates
- QueryClientProvider
- React Query Devtools
- Automatic cache invalidation

## Dependencies Added

- `@tanstack/react-query@5` - Data fetching library
- `@tanstack/react-query-devtools@5` - Developer tools

## Changes Made

### 1. main.jsx

- Added QueryClientProvider wrapper
- Added ReactQueryDevtools component

### 2. projectHooks.js (Refactored)

- `useProjects()` - Uses useQuery with pagination
- `useSaveProject()` - Uses useMutation with cache invalidation

### 3. ProjectsPage.jsx (Refactored)

- Uses React Query states: data, isPending, isError, isFetching
- Pagination with Previous/Next buttons
- Shows "Refreshing..." toast when fetching in background

### 4. ProjectForm.jsx (Updated)

- Uses useSaveProject hook directly
- Removed onSave prop
- Shows "Saving..." toast with isPending state

### 5. ProjectList.jsx (Simplified)

- Removed onSave prop (no longer needed)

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

## React Query Concepts

### useQuery

```javascript
const { data, isPending, isError, isFetching } = useQuery({
  queryKey: ['projects', page],
  queryFn: () => projectAPI.get(page + 1),
  placeholderData: (previousData) => previousData,
})
```

### useMutation

```javascript
const { mutate, isPending } = useMutation({
  mutationFn: (project) => projectAPI.put(project),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
})
```

## React Query Devtools

- Click the floating React Query logo in bottom-left corner
- View all queries and their states
- Inspect cache data
- Trigger refetches manually

## Benefits of React Query

1. **Automatic Caching** - Data is cached and reused
2. **Background Refetching** - Data stays fresh
3. **Optimistic Updates** - UI updates immediately
4. **Error Handling** - Built-in error states
5. **Loading States** - Built-in loading indicators
6. **DevTools** - Great debugging experience
7. **Less Boilerplate** - Much less code than manual fetch

## Testing

- Page through projects using Previous/Next buttons
- Edit a project and see the "Saving..." toast
- Watch the cache update after save
- Use DevTools to inspect query states
- Stop the API server to test error handling
