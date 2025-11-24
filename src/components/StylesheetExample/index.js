import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * STYLESHEET - LESSON 1
 * 
 * What you'll learn:
 * 1. What is StyleSheet?
 * 2. How to create styles
 * 3. Applying styles to components
 * 4. Style inheritance
 */
const StylesheetExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>1. StyleSheet Basics</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What is StyleSheet? 🎨</Text>
        <Text style={styles.theoryText}>
          • StyleSheet organizes your styles
        </Text>
        <Text style={styles.theoryText}>
          • Better performance than inline styles
        </Text>
        <Text style={styles.theoryText}>
          • Helps in code organization
        </Text>
        <Text style={styles.theoryText}>
          • Similar to CSS but in JavaScript
        </Text>
      </View>

      {/* Basic Styling Examples */}
      <View style={styles.examplesContainer}>
        
        {/* Example 1: Simple Box */}
        <Text style={styles.exampleTitle}>Simple Box:</Text>
        <View style={styles.simpleBox}>
          <Text style={styles.simpleText}>Hello Style!</Text>
        </View>

        {/* Example 2: Colored Boxes */}
        <Text style={styles.exampleTitle}>Colored Boxes:</Text>
        <View style={styles.colorContainer}>
          <View style={[styles.colorBox, styles.redBox]}>
            <Text style={styles.colorText}>Red</Text>
          </View>
          <View style={[styles.colorBox, styles.blueBox]}>
            <Text style={styles.colorText}>Blue</Text>
          </View>
          <View style={[styles.colorBox, styles.greenBox]}>
            <Text style={styles.colorText}>Green</Text>
          </View>
        </View>

        {/* Example 3: Text Styling */}
        <Text style={styles.exampleTitle}>Text Styling:</Text>
        <View style={styles.textExamples}>
          <Text style={styles.boldText}>This is bold text</Text>
          <Text style={styles.italicText}>This is italic text</Text>
          <Text style={styles.coloredText}>This is colored text</Text>
          <Text style={styles.largeText}>This is large text</Text>
        </View>

        {/* Example 4: Border Examples */}
        <Text style={styles.exampleTitle}>Borders:</Text>
        <View style={styles.borderContainer}>
          <View style={[styles.borderExample, styles.solidBorder]}>
            <Text>Solid Border</Text>
          </View>
          <View style={[styles.borderExample, styles.dashedBorder]}>
            <Text>Dashed Border</Text>
          </View>
          <View style={[styles.borderExample, styles.roundedBorder]}>
            <Text>Rounded Border</Text>
          </View>
        </View>

      </View>

      {/* Simple Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>How StyleSheet Works:</Text>
        <Text style={styles.explanationText}>
          1. Create styles using StyleSheet.create()
        </Text>
        <Text style={styles.explanationText}>
          2. Apply styles with style={styles.name}
        </Text>
        <Text style={styles.explanationText}>
          3. Use arrays for multiple styles
        </Text>
        <Text style={styles.explanationText}>
          4. Styles are just JavaScript objects
        </Text>
      </View>
    </View>
  );
};

// ALL STYLES DEFINED HERE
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
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 16,
  },
  theoryBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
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
  examplesContainer: {
    marginBottom: 20,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  // Simple Box Styles
  simpleBox: {
    backgroundColor: '#FFEB3B',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  simpleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  // Color Box Styles
  colorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  colorBox: {
    width: 80,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redBox: {
    backgroundColor: '#F44336',
  },
  blueBox: {
    backgroundColor: '#2196F3',
  },
  greenBox: {
    backgroundColor: '#4CAF50',
  },
  colorText: {
    color: 'white',
    fontWeight: 'bold',
  },
  // Text Styles
  textExamples: {
    marginBottom: 16,
  },
  boldText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  italicText: {
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  coloredText: {
    fontSize: 16,
    color: '#E91E63',
    marginBottom: 4,
  },
  largeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9C27B0',
  },
  // Border Styles
  borderContainer: {
    marginBottom: 16,
  },
  borderExample: {
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  solidBorder: {
    borderWidth: 2,
    borderColor: '#333',
    borderStyle: 'solid',
  },
  dashedBorder: {
    borderWidth: 2,
    borderColor: '#666',
    borderStyle: 'dashed',
  },
  roundedBorder: {
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 20,
  },
  // Explanation
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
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

export default StylesheetExample;