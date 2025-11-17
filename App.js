import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  FlatList, 
  TouchableOpacity,
  StyleSheet 
} from 'react-native';

const App = () => {
  // State variables
  const [name, setName] = useState('Test');
  const [tasks, setTasks] = useState([]); //Task01,
  const [isDarkMode, setIsDarkMode] = useState(false);

   const darkFunction = ()=>{
    console.log("Button click");
    setIsDarkMode(!isDarkMode)
    
   }
  // Add new task
  const addTask = () => {
    console.log("Task=====>",tasks);
    
    if (name.trim()) {
      setTasks([...tasks, { 
        id: Date.now().toString(), 
        text: name,
        completed: false 
      }]);
      setName('');
    }
  };

  // Toggle task completion
  const toggleTask = (taskId) => {
    console.log("39------------->",tasks);
    console.log("40-------------->",taskId);
    
    
    setTasks(tasks.map(task => 
      
      task.id === taskId //{"completed": false, "id": "1763398600946", "text": "Test"
        ? { ...task, completed: !task.completed } 
        : task
    ));
  };

  // Delete task
  const deleteTask = (taskId) => { 
    console.log("53==========>",tasks);
    
    console.log("taskId=======+>",taskId);
    if (taskId) {
       setTasks(tasks.filter(task => task.id !== taskId));
    }
   
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={[styles.title, isDarkMode && styles.darkText]}>
          Simple Todo App
        </Text>
        
        {/* Conditional Rendering Example */}
        {name ? (
          <Text style={styles.greeting}>Hello, {name}! 👋</Text>
        ) : (
          <Text style={styles.placeholder}>Enter your name below</Text>
        )}
      </View>

      {/* Theme Toggle */}
      <View style={styles.themeSection}>
        <Text style={isDarkMode ? styles.darkText : styles.lightText}>
          {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </Text>
        <Button
          title={isDarkMode ? "Switch to Light" : "Switch to Dark"}
          onPress={() => setIsDarkMode(!isDarkMode)} //false-->true-->false-->true
          //onPress={darkFunction}
          color={isDarkMode ? "#FFA500" : "#2196F3"}
        />
      </View>

      {/* Add Task Section */}
      <View style={styles.inputSection}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter task..."
          value={name}
          onChangeText={setName}
          placeholderTextColor={isDarkMode ? "#f9f1f1ff" : "#0e0d0dff"}
        />
        <Button 
          title="Add Task" 
          onPress={addTask}
          disabled={!name.trim()}
          color="#4CAF50"
        />
      </View>

      {/* Tasks Counter - JavaScript in JSX */}
      <View style={styles.counterSection}>
        <Text style={isDarkMode ? styles.darkText : styles.lightText}>
          Total Tasks: {tasks.length} | 
          Completed: {tasks.filter(t => t.completed).length} | 
          Pending: {tasks.filter(t => !t.completed).length}
        </Text>
      </View>

      {/* Tasks List - List Rendering */}
      
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        
        renderItem={({ item }) => (
          <View style={[
            styles.taskItem,
            item.completed && styles.completedTask
          ]}>
            <TouchableOpacity 
              style={styles.taskContent}
              onPress={() => toggleTask(item.id)}
            >
              <Text style={[
                styles.taskText,
                item.completed && styles.completedText
              ]}>
                {item.completed ? '✅' : '⭕'} {item.text}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
        style={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No tasks yet. Add some tasks above! 📝
          </Text>
        }
      />

    </View>
  );
};

// Styles - JavaScript Objects for Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  darkText: {
    color: 'white',
  },
  lightText: {
    color: '#333',
  },
  greeting: {
    fontSize: 16,
    color: 'black',
    marginTop: 5,
  },
  placeholder: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    fontStyle: 'italic',
  },
  themeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
  },
  inputSection: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#7a0d0dff',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: 'red',
    
  },
  counterSection: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  list: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    backgroundColor: 'Red',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  completedTask: {
    backgroundColor: '#f0fff0',
  },
  taskContent: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  deleteButton: {
    padding: 8,
  },
  deleteText: {
    fontSize: 18,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
    fontStyle: 'italic',
  },
});

export default App;