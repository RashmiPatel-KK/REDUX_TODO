import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos } from '../application/actions/todosActions';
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
} from '@mui/material';

export default function Todos() {
  const { loading, todos, error } = useSelector(
    (state) => state.todos || { loading: false, todos: [], error: '' }
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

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
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {todos.map((todo) => (
            <TableRow key={todo.id}>
              <TableCell>{todo.id}</TableCell>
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
    </TableContainer>
  );
}
