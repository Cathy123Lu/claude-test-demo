# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Cool TodoList is a feature-rich React application with animations, theme switching, drag-and-drop functionality, and data persistence. The app uses Vite as the build tool and includes modern UI libraries like Framer Motion and @dnd-kit.

## Common Development Commands

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Architecture & Key Concepts

### State Management Pattern
- **Local Storage Hook** (`src/hooks/useLocalStorage.js`): Custom React hook providing localStorage persistence with automatic JSON serialization/deserialization
- **Theme Hook** (`src/hooks/useTheme.js`): Manages light/dark theme by applying `data-theme` attribute to document root
- **Component State**: Todo list and filter state are managed in `App.jsx` using React's `useState`

### Drag & Drop System
- Uses `@dnd-kit` library with `DndContext` in `App.jsx`
- Only enabled when viewing "all" todos (not when filtered)
- Drag operations trigger reordering via `arrayMove()` from `@dnd-kit/sortable`
- `DragOverlay` displays visual feedback during dragging
- Sensors configured for both pointer (mouse/touch) and keyboard interaction

### Animation Framework
- **Framer Motion** for all UI animations (entry, exit, interactions)
- Animations use `motion.div`, `AnimatePresence`, and gesture properties (`whileHover`, `whileTap`)
- `AnimatePresence mode="popLayout"` for smooth item additions/removals in todo list

### Theme System
- CSS Variables approach with `:root[data-theme="light"]` and `:root[data-theme="dark"]` selectors in `src/styles.css`
- Theme preference persisted to localStorage
- Components inherit theme colors automatically through CSS variables

### Data Structure
Todo objects contain:
- `id`: Unique identifier (timestamp-based string)
- `text`: Task content
- `completed`: Boolean flag
- `createdAt`: ISO timestamp

### Filtering Implementation
- Three filter states: 'all', 'active', 'completed'
- Filtered todos computed in App.jsx
- Drag-and-drop only works in 'all' view
- Empty state messages vary by filter type and completion state

## Project Structure

- `src/App.jsx` - Main component (state management, filter logic, drag-drop setup, layout)
- `src/components/` - UI components (TodoItem, AddTodo)
- `src/hooks/` - Custom React hooks (useLocalStorage, useTheme)
- `src/styles.css` - Global styles with CSS variables for theming
- `src/main.jsx` - Entry point
- `vite.config.js` - Vite configuration (port 3000, auto-open)

## Important Details

### localStorage Keys
- `todos`: Array of todo objects
- `theme`: String value ('light' or 'dark')

### CSS Variables
Define colors in `src/styles.css` for both light and dark themes:
- `--bg-gradient-1`, `--bg-gradient-2`: Background gradients
- `--text-primary`, `--text-secondary`: Text colors
- Additional theme variables for shadows, borders, etc.

### Performance Considerations
- Todo ID generation uses `Date.now().toString()` - ensure sufficient spacing between additions
- AnimatePresence with popLayout can impact performance with very large lists (100+)
- Drag-drop disables when filtering to reduce computational overhead

## Development Notes

- All components are functional components using React hooks
- Two-space indentation (per user preference)
- Comments use English, code uses Chinese for user-facing text
- No TypeScript - vanilla JavaScript with JSX
- No testing framework installed - add as needed
