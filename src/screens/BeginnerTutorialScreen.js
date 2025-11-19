import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import ButtonEvents from '../components/ButtonEvents';
import TextInputEvents from '../components/TextInputEvents';
import TouchableExamples from '../components/TouchableExamples';
// import ButtonEvents from '../components/1_ButtonEvents';
// import TextInputEvents from '../components/2_TextInputEvents';
// import TouchableExamples from '../components/3_TouchableExamples';

const BeginnerTutorialScreen = () => {
  const [currentLesson, setCurrentLesson] = useState(1);

  return (
    <View style={{ flex: 1, backgroundColor: '#f0f8ff' }}>
      
      {/* Header */}
      <View style={{ padding: 20, backgroundColor: 'white', alignItems: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#2196F3' }}>
          Event Handling Tutorial
        </Text>
        <Text style={{ fontSize: 16, color: '#666', marginTop: 5 }}>
          Learn Step by Step - Perfect for Beginners!
        </Text>
      </View>

      {/* Lesson Navigation */}
      <ScrollView 
        horizontal 
        style={{ 
          padding: 10, 
          backgroundColor: 'white',
          borderBottomWidth: 1,
          borderBottomColor: '#e0e0e0'
        }}
      >
        <Text
          style={{
            padding: 15,
            margin: 5,
            backgroundColor: currentLesson === 1 ? '#2196F3' : '#f0f0f0',
            color: currentLesson === 1 ? 'white' : '#333',
            borderRadius: 10,
            fontWeight: 'bold',
            fontSize: 16,
          }}
          onPress={() => setCurrentLesson(1)}
        >
          1. Button Events
        </Text>
        
        <Text
          style={{
            padding: 15,
            margin: 5,
            backgroundColor: currentLesson === 2 ? '#2196F3' : '#f0f0f0',
            color: currentLesson === 2 ? 'white' : '#333',
            borderRadius: 10,
            fontWeight: 'bold',
            fontSize: 16,
          }}
          onPress={() => setCurrentLesson(2)}
        >
          2. Text Input Events
        </Text>
        
        <Text
          style={{
            padding: 15,
            margin: 5,
            backgroundColor: currentLesson === 3 ? '#2196F3' : '#f0f0f0',
            color: currentLesson === 3 ? 'white' : '#333',
            borderRadius: 10,
            fontWeight: 'bold',
            fontSize: 16,
          }}
          onPress={() => setCurrentLesson(3)}
        >
          3. Touchable Examples
        </Text>
      </ScrollView>

      {/* Current Lesson Content */}
      <ScrollView style={{ flex: 1, padding: 10 }}>
        {currentLesson === 1 && <ButtonEvents />}
        {currentLesson === 2 && <TextInputEvents />}
        {currentLesson === 3 && <TouchableExamples />}
      </ScrollView>

    </View>
  );
};

export default BeginnerTutorialScreen;