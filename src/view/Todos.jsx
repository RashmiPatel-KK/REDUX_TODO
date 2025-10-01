import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, fetchTodos } from '../application/actions/todosActions';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from '@mui/material';

export default function Todos() {
  const { loading, todos, error } = useSelector(
    (state) => state.todos || { loading: false, todos: [], error: '' }
  );
  const dispatch = useDispatch();
  
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleAddTodo = () => {
    if (!title.trim()) return;
    dispatch(addTodo(title));
    setTitle("");
    setOpen(false);
  };


  if (loading)
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <CircularProgress />
      </div>
    );
  if (error)
    return (
      <Typography variant="h6" color="error" align="center" sx={{ mt: 5 }}>
        Error: {error}
      </Typography>
    );

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 900, margin: '50px auto', padding: 2 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Todos List
      </Typography>
       <Button
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
        onClick={() => setOpen(true)}
      >
        Add Todo
      </Button>
      <Table>
        <TableHead>
          <TableRow>
            {/* <TableCell>ID</TableCell> */}
            <TableCell>Title</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {todos.map((todo) => (
            <TableRow key={todo.id}>
              {/* <TableCell>{todo.id}</TableCell> */}
              <TableCell>{todo.title}</TableCell>
              <TableCell>
                <Chip
                  label={todo.completed ? 'Completed' : 'Pending'}
                  color={todo.completed ? 'success' : 'warning'}
                  variant="outlined"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Add Todo Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Todo</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Todo Title"
            type="text"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddTodo}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </TableContainer>
  );
}
