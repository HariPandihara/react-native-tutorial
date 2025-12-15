import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet } from 'react-native';

/**
 * FUNCTIONAL COMPONENT - Lesson 3
 * 
 * Theory:
 * - Defined as JavaScript functions
 * - Can use Hooks (useState, useEffect)
 * - Modern way to write components
 * - Simpler than class components
 */
const FunctionalComponent = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Event handlers
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.title, isDarkMode && styles.darkText]}>
        3. Functional Component
      </Text>
      
      {/* Theory Section */}
      <View style={[styles.theoryBox, isDarkMode && styles.darkTheoryBox]}>
        <Text style={[styles.theoryTitle, isDarkMode && styles.darkText]}>
          What is a Functional Component? ⚛️
        </Text>
        <Text style={[styles.theoryText, isDarkMode && styles.darkText]}>
          • Defined as a JavaScript function
        </Text>
        <Text style={[styles.theoryText, isDarkMode && styles.darkText]}>
          • Uses Hooks for state and effects
        </Text>
        <Text style={[styles.theoryText, isDarkMode && styles.darkText]}>
          • Simpler syntax than class components
        </Text>
        <Text style={[styles.theoryText, isDarkMode && styles.darkText]}>
          • Modern React best practice
        </Text>
      </View>

      {/* Demo Section */}
      <View style={styles.demoSection}>
        
        {/* Counter Example */}
        <View style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.cardTitle, isDarkMode && styles.darkText]}>
            Counter with useState Hook
          </Text>
          <Text style={[styles.counterText, isDarkMode && styles.darkText]}>
            Count: {count}
          </Text>
          <View style={styles.buttonGroup}>
            <View style={styles.buttonWrapper}>
              <Button title="Increment" onPress={increment} color="#4CAF50" />
            </View>
            <View style={styles.buttonWrapper}>
              <Button title="Decrement" onPress={decrement} color="#F44336" />
            </View>
            <View style={styles.buttonWrapper}>
              <Button title="Reset" onPress={reset} color="#FF9800" />
            </View>
          </View>
        </View>

        {/* Form Example */}
        <View style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.cardTitle, isDarkMode && styles.darkText]}>
            Form with useState Hook
          </Text>
          <TextInput
            style={[styles.input, isDarkMode && styles.darkInput]}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            placeholderTextColor={isDarkMode ? '#aaa' : '#666'}
          />
          {name ? (
            <Text style={[styles.greeting, isDarkMode && styles.darkText]}>
              👋 Hello, {name}!
            </Text>
          ) : (
            <Text style={[styles.placeholder, isDarkMode && styles.darkText]}>
              Type your name above
            </Text>
          )}
        </View>

        {/* Theme Toggle */}
        <View style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.cardTitle, isDarkMode && styles.darkText]}>
            Theme Toggle
          </Text>
          <View style={styles.themeToggle}>
            <Text style={[styles.themeText, isDarkMode && styles.darkText]}>
              {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </Text>
            <Button 
              title={isDarkMode ? "Switch to Light" : "Switch to Dark"}
              onPress={toggleTheme}
              color={isDarkMode ? "#FF9800" : "#2196F3"}
            />
          </View>
        </View>

        {/* Custom Functional Components */}
        <View style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.cardTitle, isDarkMode && styles.darkText]}>
            Custom Functional Components
          </Text>
          
          <View style={styles.componentsGrid}>
            <WelcomeMessage 
              username={name || "Guest"}
              isDarkMode={isDarkMode}
            />
            <UserStatus 
              isOnline={true}
              lastSeen="Just now"
              isDarkMode={isDarkMode}
            />
            <NotificationBadge 
              count={3}
              isDarkMode={isDarkMode}
            />
          </View>
        </View>

      </View>

      {/* Explanation */}
      <View style={[styles.explanation, isDarkMode && styles.darkExplanation]}>
        <Text style={[styles.explanationTitle, isDarkMode && styles.darkText]}>
          Functional Component Features:
        </Text>
        <Text style={[styles.explanationText, isDarkMode && styles.darkText]}>
          1. Uses useState for state management
        </Text>
        <Text style={[styles.explanationText, isDarkMode && styles.darkText]}>
          2. Can use useEffect for side effects
        </Text>
        <Text style={[styles.explanationText, isDarkMode && styles.darkText]}>
          3. Returns JSX directly
        </Text>
        <Text style={[styles.explanationText, isDarkMode && styles.darkText]}>
          4. No 'this' keyword needed
        </Text>
        <Text style={[styles.explanationText, isDarkMode && styles.darkText]}>
          5. Easier to read and test
        </Text>
      </View>
    </View>
  );
};

// Custom Functional Component 1
const WelcomeMessage = ({ username, isDarkMode }) => {
  return (
    <View style={styles.customComponent}>
      <Text style={[styles.customTitle, isDarkMode && styles.darkText]}>
        Welcome
      </Text>
      <Text style={[styles.customText, isDarkMode && styles.darkText]}>
        Hello, {username}!
      </Text>
    </View>
  );
};

// Custom Functional Component 2
const UserStatus = ({ isOnline, lastSeen, isDarkMode }) => {
  return (
    <View style={styles.customComponent}>
      <Text style={[styles.customTitle, isDarkMode && styles.darkText]}>
        Status
      </Text>
      <Text style={[
        styles.statusText,
        isOnline ? styles.online : styles.offline,
        isDarkMode && styles.darkText
      ]}>
        {isOnline ? '🟢 Online' : '🔴 Offline'}
      </Text>
      <Text style={[styles.customText, isDarkMode && styles.darkText]}>
        Last seen: {lastSeen}
      </Text>
    </View>
  );
};

// Custom Functional Component 3
const NotificationBadge = ({ count, isDarkMode }) => {
  return (
    <View style={styles.customComponent}>
      <Text style={[styles.customTitle, isDarkMode && styles.darkText]}>
        Notifications
      </Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
      <Text style={[styles.customText, isDarkMode && styles.darkText]}>
        New notifications
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 16,
  },
  darkText: {
    color: 'white',
  },
  theoryBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  darkTheoryBox: {
    backgroundColor: '#2d3748',
  },
  theoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 8,
  },
  theoryText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
    lineHeight: 18,
  },
  demoSection: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  darkCard: {
    backgroundColor: '#2d3748',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  counterText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 12,
    color: '#2196F3',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 6,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: 'white',
  },
  darkInput: {
    backgroundColor: '#4a5568',
    borderColor: '#718096',
    color: 'white',
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  placeholder: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  themeToggle: {
    alignItems: 'center',
  },
  themeText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  componentsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  customComponent: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  customTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#666',
  },
  customText: {
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  online: {
    color: '#4CAF50',
  },
  offline: {
    color: '#F44336',
  },
  badge: {
    backgroundColor: '#E91E63',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  darkExplanation: {
    backgroundColor: '#2d3748',
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  explanationText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
});

export default FunctionalComponent;