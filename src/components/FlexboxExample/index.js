import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * FLEXBOX - LESSON 2
 * 
 * What you'll learn:
 * 1. What is Flexbox?
 * 2. Flex direction (row vs column)
 * 3. Justify content (main axis)
 * 4. Align items (cross axis)
 */
const FlexboxExample = () => {
  const [flexDirection, setFlexDirection] = useState('row');
  const [justifyContent, setJustifyContent] = useState('flex-start');
  const [alignItems, setAlignItems] = useState('flex-start');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>2. Flexbox Layout</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What is Flexbox? 📐</Text>
        <Text style={styles.theoryText}>
          • Flexbox arranges items in containers
        </Text>
        <Text style={styles.theoryText}>
          • Automatically adjusts to screen size
        </Text>
        <Text style={styles.theoryText}>
          • Perfect for responsive layouts
        </Text>
        <Text style={styles.theoryText}>
          • Main concepts: direction, justify, align
        </Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Text style={styles.controlTitle}>Flex Direction:</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.button, flexDirection === 'row' && styles.activeButton]}
            onPress={() => setFlexDirection('row')}
          >
            <Text style={styles.buttonText}>Row →</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, flexDirection === 'column' && styles.activeButton]}
            onPress={() => setFlexDirection('column')}
          >
            <Text style={styles.buttonText}>Column ↓</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.controlTitle}>Justify Content:</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.smallButton, justifyContent === 'flex-start' && styles.activeButton]}
            onPress={() => setJustifyContent('flex-start')}
          >
            <Text style={styles.smallButtonText}>Start</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.smallButton, justifyContent === 'center' && styles.activeButton]}
            onPress={() => setJustifyContent('center')}
          >
            <Text style={styles.smallButtonText}>Center</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.smallButton, justifyContent === 'flex-end' && styles.activeButton]}
            onPress={() => setJustifyContent('flex-end')}
          >
            <Text style={styles.smallButtonText}>End</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.smallButton, justifyContent === 'space-between' && styles.activeButton]}
            onPress={() => setJustifyContent('space-between')}
          >
            <Text style={styles.smallButtonText}>Between</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.controlTitle}>Align Items:</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.smallButton, alignItems === 'flex-start' && styles.activeButton]}
            onPress={() => setAlignItems('flex-start')}
          >
            <Text style={styles.smallButtonText}>Start</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.smallButton, alignItems === 'center' && styles.activeButton]}
            onPress={() => setAlignItems('center')}
          >
            <Text style={styles.smallButtonText}>Center</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.smallButton, alignItems === 'flex-end' && styles.activeButton]}
            onPress={() => setAlignItems('flex-end')}
          >
            <Text style={styles.smallButtonText}>End</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Flexbox Demo */}
      <View style={styles.demoContainer}>
        <Text style={styles.demoTitle}>
          Current: {flexDirection} | {justifyContent} | {alignItems}
        </Text>
        
        <View style={[
          styles.flexContainer,
          { 
            flexDirection: flexDirection, //column
            justifyContent: justifyContent, //center
            alignItems: alignItems //end
          }
        ]}>
          <View style={[styles.flexItem, styles.item1]}>
            <Text style={styles.itemText}>1</Text>
          </View>
          <View style={[styles.flexItem, styles.item2]}>
            <Text style={styles.itemText}>2</Text>
          </View>
          <View style={[styles.flexItem, styles.item3]}>
            <Text style={styles.itemText}>3</Text>
          </View>
        </View>
      </View>

      {/* Flexbox Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>Flexbox Concepts:</Text>
        
        <View style={styles.concept}>
          <Text style={styles.conceptTitle}>flexDirection:</Text>
          <Text style={styles.conceptText}>• row: Left to right</Text>
          <Text style={styles.conceptText}>• column: Top to bottom</Text>
        </View>

        <View style={styles.concept}>
          <Text style={styles.conceptTitle}>justifyContent:</Text>
          <Text style={styles.conceptText}>• flex-start: Start of container</Text>
          <Text style={styles.conceptText}>• center: Center of container</Text>
          <Text style={styles.conceptText}>• flex-end: End of container</Text>
          <Text style={styles.conceptText}>• space-between: Equal space between</Text>
        </View>

        <View style={styles.concept}>
          <Text style={styles.conceptTitle}>alignItems:</Text>
          <Text style={styles.conceptText}>• flex-start: Top of container</Text>
          <Text style={styles.conceptText}>• center: Middle of container</Text>
          <Text style={styles.conceptText}>• flex-end: Bottom of container</Text>
        </View>
      </View>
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
  controls: {
    marginBottom: 20,
  },
  controlTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  button: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 6,
    marginRight: 8,
    marginBottom: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  smallButton: {
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
    minWidth: 60,
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  smallButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  demoContainer: {
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#666',
  },
  flexContainer: {
    backgroundColor: '#f8f9fa',
    height: 200,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    padding: 10,
  },
  flexItem: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item1: {
    backgroundColor: '#FF6B6B',
  },
  item2: {
    backgroundColor: '#4ECDC4',
  },
  item3: {
    backgroundColor: '#FFE66D',
  },
  itemText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  concept: {
    marginBottom: 12,
  },
  conceptTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#2196F3',
  },
  conceptText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 2,
  },
});

export default FlexboxExample;