// components/AddTodo.js - UPDATED
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  const handleAdd = () => {
    if (text.trim().length === 0) {
      Alert.alert('Oops!', 'Please enter a todo');
      return;
    }
    
    // Add "IMPORTANT:" prefix if marked important
    const finalText = isImportant ? `⭐ ${text}` : text;
    onAdd(finalText);
    setText('');
    setIsImportant(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAdd}
        />
        
        <TouchableOpacity
          style={[styles.importantButton, isImportant && styles.importantActive]}
          onPress={() => setIsImportant(!isImportant)}
        >
          <Text style={styles.importantButtonText}>
            {isImportant ? '⭐' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.buttonRow}>
        <Button 
          title={`Add Todo ${isImportant ? '(⭐)' : ''}`} 
          onPress={handleAdd} 
          color="#4CAF50"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    marginRight: 10,
  },
  importantButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFECB3',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD54F',
  },
  importantActive: {
    backgroundColor: '#FFF3E0',
    borderColor: '#FF8A65',
  },
  importantButtonText: {
    fontSize: 20,
  },
  buttonRow: {
    marginTop: 10,
  },
});

export default AddTodo;