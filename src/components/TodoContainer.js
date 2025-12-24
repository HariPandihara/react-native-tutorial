import React, { useState } from 'react';
import { View } from 'react-native';
import TodoList from './TodoList';
import AddTodo from './AddTodo';

const TodoContainer = () => {
  // State - our data that changes
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Native', done: false },
    { id: 2, text: 'Practice Components', done: true },
    { id: 3, text: 'Build Todo App', done: false },
  ]);

  // Function to add new todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Simple ID using timestamp
      text: text,
      done: false,
    };
    setTodos([...todos, newTodo]);
  };

  // Function to toggle todo status
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // Function to delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* Presentational components */}
      <AddTodo onAdd={addTodo} />
      <TodoList 
        todos={todos} 
        onToggle={toggleTodo} 
        onDelete={deleteTodo} 
      />
    </View>
  );
};

export default TodoContainer;