import React, { useState } from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

/**
 * BUTTON EVENTS - LESSON 1
 * 
 * What you'll learn:
 * 1. What is an event?
 * 2. How to handle button presses
 * 3. Using Alert for messages
 * 4. Updating screen with useState
 */
const ButtonEvents = () => {
  // State to remember data
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState('Press any button!');

  // Event Handler Functions
  const handleIncrement = () => {
    setCounter(counter + 1);
    setMessage('You increased the counter! ➕');
  };

  const handleDecrement = () => {
    setCounter(counter - 1);
    setMessage('You decreased the counter! ➖');
  };

  const handleReset = () => {
    setCounter(0);
    setMessage('Counter reset! 🔄');
  };

  const handleAlert = () => {
    Alert.alert('Hello!', 'This is an alert message!');
    setMessage('You showed an alert! 📢');
  };

  const handleGreeting = () => {
    Alert.alert('Welcome!', 'Nice to meet you! 👋');
    setMessage('You sent a greeting! 🎉');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lesson 1: Button Events</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What are Events? 🤔</Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>Events</Text> are user actions like tapping buttons
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>onPress</Text> is the event for button taps
        </Text>
        <Text style={styles.theoryText}>
          • When button is pressed, it calls a function
        </Text>
        <Text style={styles.theoryText}>
          • The function can update the screen or show messages
        </Text>
      </View>

      {/* Counter Display */}
      <View style={styles.counterBox}>
        <Text style={styles.counterText}>{counter}</Text>
        <Text style={styles.messageText}>{message}</Text>
      </View>

      {/* Counter Buttons */}
      <View style={styles.buttonGroup}>
        <Text style={styles.sectionTitle}>Counter Buttons:</Text>
        <Button title="Increase +" onPress={handleIncrement} color="#4CAF50" />
        <Button title="Decrease -" onPress={handleDecrement} color="#FF6B6B" />
        <Button title="Reset to 0" onPress={handleReset} color="#FFA500" />
      </View>

      {/* Alert Buttons */}
      <View style={styles.buttonGroup}>
        <Text style={styles.sectionTitle}>Alert Buttons:</Text>
        <Button title="Show Alert" onPress={handleAlert} color="#2196F3" />
        <Button title="Say Hello" onPress={handleGreeting} color="#9C27B0" />
      </View>

      {/* Simple Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>How It Works:</Text>
        <Text style={styles.explanationText}>
          1. You press a button
        </Text>
        <Text style={styles.explanationText}>
          2. The <Text style={styles.code}>onPress</Text> event fires
        </Text>
        <Text style={styles.explanationText}>
          3. It calls the function (like <Text style={styles.code}>handleIncrement</Text>)
        </Text>
        <Text style={styles.explanationText}>
          4. The function updates the screen
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2196F3',
  },
  theoryBox: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  theoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1976D2',
  },
  theoryText: {
    fontSize: 14,
    marginBottom: 5,
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
  counterBox: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  messageText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  buttonGroup: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  explanationText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
  code: {
    fontFamily: 'monospace',
    backgroundColor: '#eee',
    padding: 2,
    borderRadius: 3,
  },
});

export default ButtonEvents;