import {
  Paper,
  Typography,
  Box,
  IconButton,
  Checkbox,
  Chip,
} from '@mui/material'
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material'

const TodoItem = ({ todo, onDelete, onToggleComplete, onEdit }) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        opacity: todo.completed ? 0.7 : 1,
      }}
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggleComplete(todo._id, todo.completed)}
      />

      <Box sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          sx={{
            textDecoration: todo.completed ? 'line-through' : 'none',
          }}
        >
          {todo.title}
        </Typography>
        {todo.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              textDecoration: todo.completed ? 'line-through' : 'none',
            }}
          >
            {todo.description}
          </Typography>
        )}
        {todo.createdAt && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            Created: {new Date(todo.createdAt).toLocaleDateString()}
          </Typography>
        )}
      </Box>

      <Chip
        label={todo.completed ? 'Completed' : 'Pending'}
        color={todo.completed ? 'success' : 'default'}
        size="small"
      />

      <IconButton
        color="primary"
        onClick={() => onEdit(todo._id)}
        disabled={todo.completed}
      >
        <EditIcon />
      </IconButton>

      <IconButton
        color="error"
        onClick={() => {
          if (window.confirm('Are you sure you want to delete this todo?')) {
            onDelete(todo._id)
          }
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Paper>
  )
}

export default TodoItem

