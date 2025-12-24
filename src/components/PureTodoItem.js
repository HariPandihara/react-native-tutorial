// components/PureTodoItem.js
import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// This is a PURE COMPONENT using React.memo
// It only re-renders when its props actually change
const PureTodoItem = memo(({ todo, onToggle, onDelete }) => {
  console.log('🔁 PureTodoItem rendered:', todo.id);
  
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onToggle(todo.id)} style={styles.leftSection}>
        <View style={[styles.checkbox, todo.done && styles.checked]}>
          {todo.done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        
        <View style={styles.textContainer}>
          <Text style={[styles.text, todo.done && styles.doneText]}>
            {todo.text}
          </Text>
          {todo.important && (
            <Text style={styles.importantTag}>⭐ Important</Text>
          )}
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={() => onDelete(todo.id)}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checked: {
    backgroundColor: '#4CAF50',
  },
  checkmark: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  importantTag: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 4,
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 18,
  },
});

export default PureTodoItem;