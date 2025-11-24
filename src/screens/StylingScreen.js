import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import StylesheetExample from '../components/StylesheetExample';

import FlexboxExample from '../components/FlexboxExample';
import LayoutExample from '../components/LayoutExample';

const StylingScreen = () => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <View style={{ padding: 16 }}>
        
        {/* Header */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#333' }}>
            🎨 Styling in React Native
          </Text>
          <Text style={{ fontSize: 16, textAlign: 'center', color: '#666', marginTop: 8 }}>
            Learn how to make your app beautiful!
          </Text>
        </View>

        {/* Theory Overview */}
        <View style={{ 
          backgroundColor: 'lightgrey', 
          padding: 20, 
          borderRadius: 12, 
          marginBottom: 20,
        }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12, color: '#2196F3' }}>
            📚 Styling Basics
          </Text>
          
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>StyleSheet</Text> - Organized styling
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Flexbox</Text> - Layout and arrangement
          </Text>
          <Text style={{ fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Layout</Text> - Positioning elements
          </Text>
        </View>

        {/* Demo Components */}
        <StylesheetExample />
        <FlexboxExample />
        <LayoutExample />

      </View>
    </ScrollView>
  );
};

export default StylingScreen;