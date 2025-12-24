import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// This is a Presentational Component
// It only cares about HOW things look
const TodoList = ({ todos, onToggle, onDelete }) => {
  // Function to render each todo item
  const renderTodo = ({ item }) => {
    return (
      <View style={styles.todoItem}>
        <TouchableOpacity onPress={() => onToggle(item.id)}>
          <View style={styles.checkbox}>
            {item.done && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>

        <Text style={[styles.todoText, item.done && styles.doneText]}>
          {item.text}
        </Text>

        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.deleteBtn}>X</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Total Todos: {todos.length}
      </Text>
      
      {todos.length === 0 ? (
        <Text style={styles.emptyText}>No todos yet. Add one!</Text>
      ) : (
        <FlatList
          data={todos}
          renderItem={renderTodo}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </View>
  );
};

// Styles - Only for appearance
const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checkmark: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  deleteBtn: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: 'gray',
    marginTop: 20,
    fontSize: 16,
  },
});

export default TodoList;