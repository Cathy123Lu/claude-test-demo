import { motion } from 'framer-motion'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const TodoItem = ({ todo, onToggle, onDelete, isDraggable = true }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: todo.id,
    disabled: !isDraggable
  })

  const style = isDraggable ? {
    transform: CSS.Transform.toString(transform),
    transition,
  } : {}

  return (
    <motion.div
      ref={isDraggable ? setNodeRef : null}
      style={style}
      className={`todo-item ${isDragging ? 'dragging' : ''}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      layout
    >
      {isDraggable && (
        <div className="drag-handle" {...attributes} {...listeners}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <circle cx="7" cy="5" r="1.5" />
            <circle cx="13" cy="5" r="1.5" />
            <circle cx="7" cy="10" r="1.5" />
            <circle cx="13" cy="10" r="1.5" />
            <circle cx="7" cy="15" r="1.5" />
            <circle cx="13" cy="15" r="1.5" />
          </svg>
        </div>
      )}

      <motion.input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        whileTap={{ scale: 0.9 }}
      />

      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>

      <motion.button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M6 6L14 14M6 14L14 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </motion.button>
    </motion.div>
  )
}

export default TodoItem
