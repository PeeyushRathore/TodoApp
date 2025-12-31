import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Button,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Pagination,
  CircularProgress,
  Alert,
  Switch,
  FormControlLabel,
  Paper,
  AppBar,
  Toolbar,
} from "@mui/material";
import {
  Search as SearchIcon,
  Add as AddIcon,
  Logout as LogoutIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import TodoItem from "../components/TodoItem";

const Dashboard = ({ darkMode, setDarkMode }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [markingAll, setMarkingAll] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    fetchTodos();
  }, [page, searchQuery]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/todos", {
        params: {
          page,
          limit: ITEMS_PER_PAGE,
          search: searchQuery,
        },
      });
      setTodos(response.data);
      setTotalPages(1); // backend doesn’t return totalPages yet
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      fetchTodos();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete todo");
    }
  };

  const handleToggleComplete = async (id, completed) => {
    try {
      await api.put(`/todos/${id}`, { isCompleted: !completed });

      fetchTodos();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update todo");
    }
  };

  const handleMarkAllCompleted = async () => {
    try {
      setMarkingAll(true);
      await api.put("/todos/mark/all");

      fetchTodos();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to mark all as completed"
      );
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Todo Dashboard {user?.role === "admin" && "(Admin)"}
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                icon={<LightModeIcon />}
                checkedIcon={<DarkModeIcon />}
              />
            }
            label="Dark Mode"
            sx={{ mr: 2 }}
          />
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Box
          sx={{
            mb: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h4" component="h1">
            My Todos
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/add-todo")}
          >
            Add Todo
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3, display: "flex", gap: 2 }}>
          <TextField
            fullWidth
            placeholder="Search todos..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="outlined"
            onClick={handleMarkAllCompleted}
            disabled={markingAll || todos.length === 0}
          >
            {markingAll ? <CircularProgress size={24} /> : "Mark All Completed"}
          </Button>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" p={4}>
            <CircularProgress />
          </Box>
        ) : todos.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h6" color="text.secondary">
              {searchQuery
                ? "No todos found matching your search."
                : "No todos found. Create your first todo!"}
            </Typography>
          </Paper>
        ) : (
          <>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onDelete={handleDelete}
                  onToggleComplete={handleToggleComplete}
                  onEdit={() => navigate(`/edit-todo/${todo._id}`)}
                />
              ))}
            </Box>

            {totalPages > 1 && (
              <Box display="flex" justifyContent="center" mt={4}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(e, value) => setPage(value)}
                  color="primary"
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default Dashboard;
