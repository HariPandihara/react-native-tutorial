import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';

// This is a Functional Component
// It's just a simple function that returns JSX
const AddTodo = ({ onAdd }) => {
  // Local state for the input text
  const [text, setText] = useState('');

  // Function to handle adding todo
  const handleAdd = () => {
    if (text.trim().length === 0) {
      Alert.alert('Oops!', 'Please enter a todo');
      return;
    }
    
    onAdd(text); // Call parent function
    setText(''); // Clear input
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="What needs to be done?"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleAdd}
      />
      <View style={styles.buttonContainer}>
        <Button 
          title="Add Todo" 
          onPress={handleAdd} 
          color="#4CAF50"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 10,
  },
});

export default AddTodo;