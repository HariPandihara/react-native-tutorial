import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import styles from './styles';

/**
 * BUTTON EVENTS COMPONENT
 * 
 * Theory:
 * - Demonstrates different ways to handle button press events
 * - Shows how to pass parameters to event handlers
 * - Explains the event object structure
 * 
 * Key Concepts:
 * 1. Simple onPress handlers
 * 2. Passing parameters to handlers
 * 3. Using Alert for user feedback
 * 4. Disabling buttons based on state
 */
const ButtonEvents = () => {
  const [pressCount, setPressCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Simple event handler
  const handleSimplePress = () => {
    setPressCount(prev => prev + 1);
  };

  // Event handler with parameters
  const handleItemPress = (itemName) => {
    setSelectedItem(itemName);
    Alert.alert('Item Selected', `You selected: ${itemName}`);
  };

  // Event handler that simulates API call
  const handleApiCall = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Data loaded successfully!');
    }, 2000);
  };

  // Event handler with event object
  const handleEventObject = (event) => {
    console.log('Event Object:', event);
    Alert.alert('Event Info', 'Check console for event object details');
  };

  // Reset everything
  const handleReset = () => {
    setPressCount(0);
    setSelectedItem(null);
    setIsLoading(false);
  };

  const items = ['Apple', 'Banana', 'Orange', 'Grapes'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>1. Button Events</Text>

      {/* Simple Button Press */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Simple onPress:</Text>
        <Button 
          title={`Pressed ${pressCount} times`}
          onPress={handleSimplePress}
          color="#2196F3"
        />
      </View>

      {/* Button with Loading State */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Loading State:</Text>
        <Button 
          title={isLoading ? "Loading..." : "Simulate API Call"}
          onPress={handleApiCall}
          color="#4CAF50"
          disabled={isLoading}
        />
      </View>

      {/* Multiple Buttons with Parameters */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Buttons with Parameters:</Text>
        <Text style={styles.selectedText}>
          Selected: {selectedItem || 'None'}
        </Text>
        <View style={styles.buttonGroup}>
          {items.map((item, index) => (
            <View key={index} style={styles.smallButton}>
              <Button 
                title={item}
                onPress={() => handleItemPress(item)}
                color="#FF9800"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Alert Examples */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alert Dialogs:</Text>
        <View style={styles.buttonGroup}>
          <View style={styles.smallButton}>
            <Button 
              title="Simple Alert"
              onPress={() => Alert.alert('Hello!', 'This is a simple alert')}
              color="#9C27B0"
            />
          </View>
          <View style={styles.smallButton}>
            <Button 
              title="Confirm Dialog"
              onPress={() => 
                Alert.alert(
                  'Confirm',
                  'Are you sure you want to proceed?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'OK', onPress: () => console.log('Confirmed') }
                  ]
                )
              }
              color="#E91E63"
            />
          </View>
        </View>
      </View>

      {/* Reset Button */}
      <View style={styles.section}>
        <Button 
          title="Reset Everything"
          onPress={handleReset}
          color="#f44336"
        />
      </View>

      {/* Theory Explanation */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>🎯 Button Events Theory:</Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>onPress</Text> - Main event for button interactions
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Arrow functions</Text> - Use {`() => handlePress(param)`} to pass parameters
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>disabled prop</Text> - Prevent multiple clicks during loading
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Alert.alert()</Text> - Show native alert dialogs
        </Text>
      </View>
    </View>
  );
};

export default ButtonEvents;