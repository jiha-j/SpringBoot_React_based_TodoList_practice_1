import { useState, useEffect } from 'react';
import { todoApi } from '../api/todoApi';

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = filter === 'ALL'
        ? await todoApi.getAll()
        : await todoApi.getByStatus(filter);
      setTodos(res.data);
    } catch (err) {
      console.error('❌ Fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [filter]);

  const addTodo = async (todo) => {
    try {
      await todoApi.create(todo);
      fetchTodos();
    } catch (err) {
      console.error('❌ Create failed:', err);
    }
  };

  const updateTodo = async (id, todo) => {
    try {
      await todoApi.update(id, todo);
      fetchTodos();
    } catch (err) {
      console.error('❌ Update failed:', err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await todoApi.delete(id);
      fetchTodos();
    } catch (err) {
      console.error('❌ Delete failed:', err);
    }
  };

  return { todos, loading, filter, setFilter, addTodo, updateTodo, deleteTodo };
};
