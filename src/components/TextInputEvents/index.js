import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

/**
 * TEXT INPUT EVENTS - LESSON 2 (FIXED VERSION)
 * 
 * Error Fix: All text must be inside <Text> components
 */
const TextInputEvents = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lesson 2: Text Input Events</Text>
      
      {/* Theory Section - FIXED: All text in <Text> components */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>Text Input Events 📝</Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>onChangeText</Text> runs when user types
        </Text>
        <Text style={styles.theoryText}>
          • It gives you the new text every time user types
        </Text>
        <Text style={styles.theoryText}>
          • You can save the text using <Text style={styles.bold}>useState</Text>
        </Text>
        <Text style={styles.theoryText}>
          • The screen updates automatically with new text
        </Text>
      </View>

      {/* Name Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Name:</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Type your name here..."
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.charCount}>
          Characters: {name.length}
        </Text>
      </View>

      {/* Email Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Email:</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Type your email here..."
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        {/* FIXED: Conditional rendering with proper Text components */}
        {email.includes('@') ? (
          <Text style={styles.validEmail}>✅ Valid email format</Text>
        ) : (
          <Text style={styles.invalidEmail}>❌ Email should contain @</Text>
        )}
      </View>

      {/* Bio Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>About You:</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Tell us something about yourself..."
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={3}
          maxLength={100}
        />
        <Text style={styles.charCount}>
          {bio.length}/100 characters
        </Text>
      </View>

      {/* Live Preview - FIXED: All text properly wrapped */}
     

      {/* Simple Explanation - FIXED */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>How Text Input Works:</Text>
        <Text style={styles.explanationText}>
          1. User types in the text input
        </Text>
        <Text style={styles.explanationText}>
          2. <Text style={styles.code}>onChangeText</Text> event fires
        </Text>
        <Text style={styles.explanationText}>
          3. The <Text style={styles.code}>setName</Text> function updates state
        </Text>
        <Text style={styles.explanationText}>
          4. Screen re-renders with new text
        </Text>
      </View>

      {/* Common Mistakes Section */}
      <View style={styles.mistakesBox}>
        <Text style={styles.mistakesTitle}>Common Mistakes to Avoid:</Text>
        <Text style={styles.mistakeText}>
          ❌ <Text style={styles.bold}>Wrong:</Text> {"Hello world"} (text without Text component)
        </Text>
        <Text style={styles.mistakeText}>
          ✅ <Text style={styles.bold}>Correct:</Text> {"<Text>Hello world</Text>"}
        </Text>
        <Text style={styles.mistakeText}>
          ❌ <Text style={styles.bold}>Wrong:</Text> {name} (variable without Text component)
        </Text>
        <Text style={styles.mistakeText}>
          ✅ <Text style={styles.bold}>Correct:</Text> {"<Text>{name}</Text>"}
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
  inputGroup: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
    height: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    textAlign: 'right',
  },
  validEmail: {
    color: '#4CAF50',
    fontSize: 12,
    marginTop: 5,
  },
  invalidEmail: {
    color: '#f44336',
    fontSize: 12,
    marginTop: 5,
  },
  previewBox: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  previewText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
  successMessage: {
    color: '#4CAF50',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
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
  mistakesBox: {
    backgroundColor: '#fff3cd',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  mistakesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#856404',
  },
  mistakeText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#856404',
    lineHeight: 20,
  },
});

export default TextInputEvents;