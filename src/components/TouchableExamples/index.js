import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';

/**
 * TOUCHABLE EXAMPLES - LESSON 3
 * 
 * What you'll learn:
 * 1. Different touchable components
 * 2. Custom button styling
 * 3. Visual feedback
 * 4. Multiple touch events
 */
const TouchableExamples = () => {
  const [tapCount, setTapCount] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  
  // Different colors for background
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

  const handleTap = () => {
    setTapCount(tapCount + 1);
  };

  const changeColor = () => {
    setColorIndex((colorIndex + 1) % colors.length);
  };

  const handleLongPress = () => {
    Alert.alert('Long Press!', 'You held the button! 🎯');
  };

  const resetCounter = () => {
    setTapCount(0);
    setColorIndex(0);
  };

  const showInfo = () => {
    Alert.alert(
      'Touchable Components',
      'TouchableOpacity: Fades when pressed (most common)\n\nTouchableHighlight: Shows background color\n\nTouchableWithoutFeedback: No visual effect',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors[colorIndex] }]}>
      <Text style={styles.title}>Lesson 3: Touchable Components</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>Touchable Components 👆</Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>TouchableOpacity</Text> - Fades when pressed
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>TouchableHighlight</Text> - Shows color when pressed
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>onPress</Text> - When user taps
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={styles.bold}>onLongPress</Text> - When user holds
        </Text>
      </View>

      {/* Tap Counter */}
      <TouchableOpacity style={styles.tapBox} onPress={handleTap}>
        <Text style={styles.tapBoxText}>Tap Me!</Text>
        <Text style={styles.counterText}>Taps: {tapCount}</Text>
        <Text style={styles.instructionText}>(This is a TouchableOpacity)</Text>
      </TouchableOpacity>

      {/* Color Changer */}
      <TouchableOpacity style={styles.colorButton} onPress={changeColor}>
        <Text style={styles.buttonText}>Change Background Color</Text>
        <Text style={styles.smallText}>Current: {colors[colorIndex]}</Text>
      </TouchableOpacity>

      {/* Long Press Example */}
      <TouchableOpacity 
        style={styles.longPressButton} 
        onPress={() => Alert.alert('Short Press', 'Normal tap!')}
        onLongPress={handleLongPress}
        delayLongPress={1000}
      >
        <Text style={styles.buttonText}>Press & Hold Me</Text>
        <Text style={styles.smallText}>(Hold for 1 second)</Text>
      </TouchableOpacity>

      {/* Reset Button */}
      <TouchableOpacity style={styles.resetButton} onPress={resetCounter}>
        <Text style={styles.buttonText}>Reset Everything</Text>
      </TouchableOpacity>

      {/* Info Button */}
      <TouchableOpacity style={styles.infoButton} onPress={showInfo}>
        <Text style={styles.buttonText}>ℹ️ Learn About Touchable Components</Text>
      </TouchableOpacity>

      {/* Simple Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>Key Points to Remember:</Text>
        <Text style={styles.explanationText}>
          • Use <Text style={styles.code}>TouchableOpacity</Text> for most buttons
        </Text>
        <Text style={styles.explanationText}>
          • Always provide visual feedback to users
        </Text>
        <Text style={styles.explanationText}>
          • <Text style={styles.code}>onPress</Text> for taps, <Text style={styles.code}>onLongPress</Text> for holds
        </Text>
        <Text style={styles.explanationText}>
          • You can style touchable components like regular Views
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
    color: '#333',
  },
  theoryBox: {
    backgroundColor: 'rgba(255,255,255,0.9)',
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
  tapBox: {
    width: '100%',
    height: 120,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  tapBoxText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  counterText: {
    color: 'white',
    fontSize: 16,
    marginTop: 5,
  },
  instructionText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 5,
  },
  colorButton: {
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  longPressButton: {
    backgroundColor: '#FF9800',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  resetButton: {
    backgroundColor: '#f44336',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  infoButton: {
    backgroundColor: '#9C27B0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  smallText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 5,
  },
  explanation: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 15,
    borderRadius: 10,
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

export default TouchableExamples;