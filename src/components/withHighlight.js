// components/withHighlight.js
import React from 'react';
import { View } from 'react-native';

// This is a HOC - Higher Order Component
// It takes a component and returns a new component with extra features
const withHighlight = (WrappedComponent) => {
  // Return a new component
  const WithHighlight = (props) => {
    // Check if todo is important
    const isImportant = props.todo?.important || false;
    
    return (
      <View style={{
        borderLeftWidth: 5,
        borderLeftColor: isImportant ? '#FF6B6B' : '#4ECDC4',
        backgroundColor: isImportant ? '#FFF5F5' : 'white',
        marginBottom: 8,
        borderRadius: 8,
        overflow: 'hidden',
      }}>
        {/* Render the original component with all its props */}
        <WrappedComponent {...props} />
      </View>
    );
  };

  // Give it a nice display name for debugging
  WithHighlight.displayName = `WithHighlight(${WrappedComponent.name || 'Component'})`;
  
  return WithHighlight;
};

export default withHighlight;