import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import ContainerComponent from '../components/ContainerComponent';
import PresentationalComponent from '../components/PresentationalComponent';
import FunctionalComponent from '../components/FunctionalComponent';
import HOCComponent from '../components/HOCComponent';
import StateStatelessComponent from '../components/StateStatelessComponent';
import PureComponentExample from '../components/PureComponentExample';

const ComponentsScreen = () => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <View style={{ padding: 16 }}>
        
        {/* Header */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#333' }}>
            🧱 React Native Components
          </Text>
          <Text style={{ fontSize: 16, textAlign: 'center', color: '#666', marginTop: 8 }}>
            Learn Different Types of Components
          </Text>
        </View>

        {/* Theory Overview */}
        <View style={{ 
          backgroundColor: 'white', 
          padding: 16, 
          borderRadius: 12, 
          marginBottom: 20,
        }}>
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12, color: '#2196F3' }}>
            📚 Component Types
          </Text>
          
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Container</Text> - Manages data and logic
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Presentational</Text> - Shows UI only
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Functional</Text> - Simple function components
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>HOC</Text> - Higher Order Components
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Stateful/Stateless</Text> - With/Without state
          </Text>
          <Text style={{ fontSize: 14, lineHeight: 20 }}>
            • <Text style={{ fontWeight: 'bold' }}>Pure</Text> - Performance optimized
          </Text>
        </View>

        {/* Demo Components */}
        <ContainerComponent />
        <PresentationalComponent />
        <FunctionalComponent />
        <HOCComponent />
        <StateStatelessComponent />
        <PureComponentExample />

      </View>
    </ScrollView>
  );
};

export default ComponentsScreen;