// components/TodoContainer.js - UPDATED with HOC usage
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import TodoList from './TodoList';
import AddTodo from './AddTodo';
import withHighlight from './withHighlight';
import PureTodoItem from './PureTodoItem';
import TodoItem from './TodoItem';

// Wrap PureTodoItem with our HOC
const HighlightedPureTodoItem = withHighlight(PureTodoItem);
// Wrap Regular TodoItem with HOC for comparison
const HighlightedRegularTodoItem = withHighlight(TodoItem);

const TodoContainer = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React Native', done: false, important: true },
    { id: 2, text: 'Practice Components', done: true, important: false },
    { id: 3, text: 'Build Todo App', done: false, important: true },
    { id: 4, text: 'Understand HOC', done: false, important: false },
    { id: 5, text: 'Learn Pure Components', done: false, important: true },
  ]);

  const [showPure, setShowPure] = useState(true);
  const [updateCount, setUpdateCount] = useState(0);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
      important: Math.random() > 0.5, // Randomly mark as important
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Function to force parent update (to demonstrate Pure vs Regular)
  const forceUpdate = () => {
    setUpdateCount(updateCount + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <Text style={styles.infoText}>
          Total Todos: {todos.length} | Completed: {todos.filter(t => t.done).length}
        </Text>
        
        <View style={styles.buttonRow}>
          <Button 
            title={showPure ? "Show Regular" : "Show Pure"} 
            onPress={() => setShowPure(!showPure)}
            color="#2196F3"
          />
          <Button 
            title={`Force Update (${updateCount})`} 
            onPress={forceUpdate}
            color="#FF9800"
          />
        </View>
        
        <Text style={styles.note}>
          {showPure ? 
            "✅ Using PURE Components (check console)" : 
            "🔄 Using REGULAR Components (check console)"}
        </Text>
      </View>

      <AddTodo onAdd={addTodo} />
      
      <Text style={styles.sectionTitle}>
        {showPure ? "📊 Pure Components (Optimized)" : "📈 Regular Components"}
      </Text>
      
      {showPure ? (
        // Using HOC-wrapped Pure Component
        <TodoList 
          todos={todos}
          renderItem={({ item }) => (
            <HighlightedPureTodoItem
              todo={item}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          )}
        />
      ) : (
        // Using HOC-wrapped Regular Component
        <TodoList 
          todos={todos}
          renderItem={({ item }) => (
            <HighlightedRegularTodoItem
              todo={item}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          )}
        />
      )}
      
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>What's happening?</Text>
        <Text style={styles.explanationText}>
          • <Text style={{color: '#4CAF50'}}>Green border</Text> = Normal todo
        </Text>
        <Text style={styles.explanationText}>
          • <Text style={{color: '#FF6B6B'}}>Red border</Text> = Important todo
        </Text>
        <Text style={styles.explanationText}>
          • <Text style={{color: '#2196F3'}}>Pure Components</Text> only update when their data changes
        </Text>
        <Text style={styles.explanationText}>
          • <Text style={{color: '#FF9800'}}>Regular Components</Text> update every time
        </Text>
        <Text style={styles.explanationText}>
          • <Text style={{color: '#9C27B0'}}>HOC</Text> adds the colored border feature
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  controls: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#1976D2',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  note: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#333',
    textAlign: 'center',
  },
  explanation: {
    backgroundColor: '#F3E5F5',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#7B1FA2',
  },
  explanationText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
});

export default TodoContainer;