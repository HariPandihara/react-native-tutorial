import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

/**
 * USER GREETING - Shows lifecycle with user input
 */
const UserGreeting = () => {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  // 1. Mount - runs once
  useEffect(() => {
    console.log('👋 Greeting component mounted');
    setIsMounted(true);
    setGreeting('Please enter your name');
    
    return () => {
      console.log('👋 Greeting component unmounted');
      setIsMounted(false);
    };
  }, []);

  // 2. Update - runs when name changes
  useEffect(() => {
    if (name.trim() !== '') {
      setGreeting(`Hello, ${name}! 👋`);
    } else {
      setGreeting('Please enter your name');
    }
  }, [name]);

  const clearName = () => {
    setName('');
  };

  return (
    <View style={{ alignItems: 'center', padding: 20, backgroundColor: '#e8f5e8', margin: 10, borderRadius: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        {greeting}
      </Text>
      
      <TextInput
        style={{ 
          borderWidth: 1, 
          borderColor: 'gray', 
          padding: 10, 
          width: 200, 
          backgroundColor: 'white',
          borderRadius: 5,
          marginBottom: 10
        }}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />
      
      <Button title="Clear" onPress={clearName} color="gray" />
      
      <Text style={{ marginTop: 15, fontSize: 12, color: 'gray' }}>
        Component Status: {isMounted ? 'MOUNTED ✅' : 'UNMOUNTED ❌'}
      </Text>
    </View>
  );
};

export default UserGreeting;