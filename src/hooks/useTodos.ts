
import { useState, useEffect } from 'react';

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export const useTodos = (storageKey: string, initialTodos: TodoItem[] = []) => {
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem(storageKey);
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
      }
    }
  }, [storageKey]);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todos));
  }, [todos, storageKey]);

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const addTodo = (text: string) => {
    if (text.trim()) {
      const newTodo: TodoItem = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false
      };
      setTodos(prev => [...prev, newTodo]);
      return true;
    }
    return false;
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    if (newText.trim()) {
      setTodos(prev => prev.map(todo => 
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      ));
      return true;
    }
    return false;
  };

  return {
    todos,
    toggleTodo,
    addTodo,
    deleteTodo,
    editTodo
  };
};
