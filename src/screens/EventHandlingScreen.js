import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import ButtonEvents from '../components/ButtonEvents';
import TextInputEvents from '../components/TextInputEvents';
import TouchableExamples from '../components/TouchableExamples';
import GestureExamples from '../components/GestureExamples';

const EventHandlingScreen = () => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <View style={{ padding: 16 }}>
        
        {/* Header Section */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#333' }}>
            🎯 Event Handling
          </Text>
          <Text style={{ fontSize: 16, textAlign: 'center', color: '#666', marginTop: 8 }}>
            Learn how to handle user interactions in React Native
          </Text>
        </View>

        {/* Theory Overview */}
        <View style={{ 
          backgroundColor: 'white', 
          padding: 16, 
          borderRadius: 12, 
          marginBottom: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12, color: '#2196F3' }}>
            📚 Event Handling Theory
          </Text>
          
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>onPress</Text> - Handle button taps and touches
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>onChangeText</Text> - Handle text input changes
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Touchable Components</Text> - Custom touch handling
          </Text>
          <Text style={{ fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Gesture Handling</Text> - Swipes, long presses, etc.
          </Text>
        </View>

        {/* Demo Components */}
        <ButtonEvents />
        <TextInputEvents />
        <TouchableExamples />
        <GestureExamples />

      </View>
    </ScrollView>
  );
};

export default EventHandlingScreen;