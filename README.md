# 🚀 Full Stack Web Development - All Labs (Lab 1 to 22)

## 📚 Student Information
- **Name:** Muhammad Maauz Mansoor
- **Roll Number:** 233599
- **Course:** Full Stack Web Development
- **Semester:** 4th Semester

---

## 📋 Labs Overview

| Lab | Topic | Description |
|-----|-------|-------------|
| Lab 1 | HTML Basics | Introduction to HTML structure and elements |
| Lab 2 | CSS Fundamentals | Styling web pages with CSS |
| Lab 3 | CSS Layout | Flexbox and Grid layouts |
| Lab 4 | JavaScript Basics | Variables, functions, and DOM |
| Lab 5 | JavaScript Advanced | Events, arrays, and objects |
| Lab 6 | JavaScript DOM | DOM manipulation and events |
| Lab 7 | JavaScript ES6+ | Modern JavaScript features |
| Lab 8 | Node.js Basics | Introduction to Node.js |
| Lab 9 | Express.js | Building web servers |
| Lab 10 | REST APIs | Creating RESTful APIs |
| Lab 11 | React - First Component | JSX, Components, Vite setup |
| Lab 12 | React - Props | Passing data between components |
| Lab 13 | React - Events | Event handling, onCancel prop |
| Lab 14 | React - Callbacks | Prop drilling, onSave callback |
| Lab 15 | React - Controlled Components | useState, Form handling |
| Lab 16 | React - Form Validation | Validation logic, Error messages |
| Lab 17 | React - REST API Setup | json-server, Mock API |
| Lab 18 | React - HTTP GET | API layer, Fetch, Pagination |
| Lab 19 | React - HTTP PUT | Update operations, PUT request |
| Lab 20 | React - Router Basics | BrowserRouter, Routes, NavLink |
| Lab 21 | React - Route Parameters | useParams, Dynamic routes |
| Lab 22 | React - Complete Project | ProjectPilot - Full CRUD App |

---

## 🌟 Featured Project: Lab 22 - ProjectPilot

The final lab is a complete React project management application featuring:
- ✅ Beautiful responsive UI with animations
- ✅ React Router for navigation
- ✅ CRUD operations for projects
- ✅ Form validation
- ✅ Pagination
- ✅ Status indicators
- ✅ LocalStorage persistence

---

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript ES6+, React 18
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, JSON Server
- **Tools:** Git, VS Code, npm, Vite

---

## 📦 How to Run Labs

### For HTML/CSS/JS Labs (Lab 1-7):
```bash
# Just open the index.html file in browser
```

### For Node.js Labs (Lab 8-10):
```bash
cd LabX
npm install
npm start
```

### For React Labs (Lab 11-22):
```bash
cd LabX/projectpilot
npm install
npm run dev
```

---

## 📂 Project Structure

```
Lab[XX]/
  └── projectpilot/
      ├── package.json
      ├── vite.config.js
      ├── index.html
      ├── db.json (Lab 17+)
      └── src/
          ├── main.jsx
          ├── App.jsx
          ├── index.css
          ├── home/
          │   └── HomePage.jsx (Lab 20+)
          └── projects/
              ├── Project.js
              ├── MockProjects.js (Lab 11-16)
              ├── projectAPI.js (Lab 17+)
              ├── ProjectsPage.jsx
              ├── ProjectList.jsx
              ├── ProjectCard.jsx
              ├── ProjectForm.jsx (Lab 13+)
              ├── ProjectPage.jsx (Lab 21+)
              └── ProjectDetail.jsx (Lab 21+)
```

---

**© 2024 Muhammad Maauz Mansoor - Roll No: 233599**

## How to Run Each Lab

1. Navigate to the lab folder:

   ```bash
   cd Lab[XX]/projectpilot
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. For Lab 11-16 (no API):

   ```bash
   npm run dev
   ```

   Open http://localhost:5173

4. For Lab 17-22 (with API):

   ```bash
   # Terminal 1 - Start API
   npm run api

   # Terminal 2 - Start frontend
   npm run dev
   ```

   - Frontend: http://localhost:5173
   - API: http://localhost:4000

## Technologies Used

- **React 18** - UI Library
- **Vite** - Build tool and dev server
- **React Router DOM v6** - Client-side routing
- **json-server** - Mock REST API
- **mini.css** - CSS framework
- **prop-types** - Runtime type checking
- **serve** - Static file server

## Key Learning Outcomes

1. **Component-Based Architecture** - Building reusable UI components
2. **State Management** - Using useState for local state
3. **Side Effects** - Using useEffect for data fetching
4. **Forms** - Controlled components and validation
5. **HTTP Operations** - GET, PUT requests with fetch API
6. **Routing** - Client-side navigation with React Router
7. **Build & Deploy** - Production builds and deployment

## API Endpoints (Lab 17+)

| Method | Endpoint                     | Description            |
| ------ | ---------------------------- | ---------------------- |
| GET    | /projects?\_page=1&\_limit=4 | Get paginated projects |
| GET    | /projects/:id                | Get single project     |
| PUT    | /projects/:id                | Update project         |

## Quick Reference

### Creating a Component

```jsx
function MyComponent(props) {
  return <div>{props.name}</div>
}
```

### Using useState

```jsx
const [value, setValue] = useState(initialValue)
```

### Using useEffect

```jsx
useEffect(() => {
  // side effect code
}, [dependencies])
```

### Event Handling

```jsx
<button onClick={() => handleClick(data)}>Click</button>
```

### Form Handling

```jsx
<input type="text" name="field" value={state.field} onChange={handleChange} />
```

### Routing

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/items/:id" element={<ItemDetail />} />
</Routes>
```
