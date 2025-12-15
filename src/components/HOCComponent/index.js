import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

/**
 * HIGHER ORDER COMPONENT (HOC) - Lesson 5
 * 
 * Theory:
 * - HOC is a function that takes a component and returns a new component
 * - Used for code reuse and sharing functionality
 * - Adds extra features to components
 */
const HOCComponent = () => {
  const [showExample, setShowExample] = useState('loading');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>5. Higher Order Component (HOC)</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What is a HOC? 🎯</Text>
        <Text style={styles.theoryText}>
          • Function that takes a component
        </Text>
        <Text style={styles.theoryText}>
          • Returns a new enhanced component
        </Text>
        <Text style={styles.theoryText}>
          • Reuses logic across components
        </Text>
        <Text style={styles.theoryText}>
          • Example: withLoading, withAuth
        </Text>
      </View>

      {/* HOC Examples */}
      <View style={styles.controls}>
        <Text style={styles.controlTitle}>Choose HOC Example:</Text>
        <View style={styles.buttonRow}>
          <Button 
            title="withLoading"
            onPress={() => setShowExample('loading')}
            color={showExample === 'loading' ? '#4CAF50' : '#9E9E9E'}
          />
          <Button 
            title="withColor"
            onPress={() => setShowExample('color')}
            color={showExample === 'color' ? '#2196F3' : '#9E9E9E'}
          />
          <Button 
            title="withCounter"
            onPress={() => setShowExample('counter')}
            color={showExample === 'counter' ? '#FF9800' : '#9E9E9E'}
          />
        </View>
      </View>

      {/* HOC Demonstrations */}
      <View style={styles.demoSection}>
        {showExample === 'loading' && <LoadingHOCDemo />}
        {showExample === 'color' && <ColorHOCDemo />}
        {showExample === 'counter' && <CounterHOCDemo />}
      </View>

      {/* HOC Structure */}
      <View style={styles.structure}>
        <Text style={styles.structureTitle}>HOC Pattern:</Text>
        <Text style={styles.codeBlock}>
          {`// 1. Define HOC function
const withFeature = (WrappedComponent) => {
  // 2. Return new component
  return (props) => {
    // 3. Add extra functionality
    const extraProps = { feature: true };
    
    // 4. Render wrapped component with extra props
    return <WrappedComponent {...props} {...extraProps} />;
  };
};

// 5. Use HOC
const EnhancedComponent = withFeature(OriginalComponent);`}
        </Text>
      </View>

      {/* Simple Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>When to Use HOC:</Text>
        <Text style={styles.explanationText}>• Share logic between components</Text>
        <Text style={styles.explanationText}>• Add loading states</Text>
        <Text style={styles.explanationText}>• Add authentication checks</Text>
        <Text style={styles.explanationText}>• Add logging or analytics</Text>
        <Text style={styles.explanationText}>• Theme or styling enhancements</Text>
      </View>
    </View>
  );
};

// =============== HOC DEFINITIONS ===============

// HOC 1: withLoading - Adds loading state
const withLoading = (WrappedComponent) => {
  return (props) => {
    const [isLoading, setIsLoading] = useState(true);

    // Simulate loading
    React.useEffect(() => {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000);
      return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>⏳ Loading...</Text>
        </View>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

// HOC 2: withColor - Adds color prop
const withColor = (WrappedComponent) => {
  return (props) => {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'];
    const [colorIndex, setColorIndex] = useState(0);

    const changeColor = () => {
      setColorIndex((colorIndex + 1) % colors.length);
    };

    return (
      <WrappedComponent 
        {...props}
        color={colors[colorIndex]}
        onChangeColor={changeColor}
      />
    );
  };
};

// HOC 3: withCounter - Adds counter functionality
const withCounter = (WrappedComponent) => {
  return (props) => {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
      <WrappedComponent 
        {...props}
        count={count}
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
    );
  };
};

// =============== DEMO COMPONENTS ===============

// Loading HOC Demo
const SimpleComponent = ({ title, message }) => (
  <View style={styles.simpleComponent}>
    <Text style={styles.componentTitle}>{title}</Text>
    <Text style={styles.componentMessage}>{message}</Text>
  </View>
);

const ComponentWithLoading = withLoading(SimpleComponent);

const LoadingHOCDemo = () => (
  <View style={styles.hocDemo}>
    <Text style={styles.demoTitle}>withLoading HOC Example</Text>
    <ComponentWithLoading 
      title="User Profile"
      message="This component has loading HOC"
    />
    <Text style={styles.demoDescription}>
      The HOC shows loading for 2 seconds, then renders the component
    </Text>
  </View>
);

// Color HOC Demo
const ColorComponent = ({ color, onChangeColor, label }) => (
  <View style={[styles.colorComponent, { backgroundColor: color }]}>
    <Text style={styles.colorText}>{label}</Text>
    <Button title="Change Color" onPress={onChangeColor} color="white" />
  </View>
);

const ComponentWithColor = withColor(ColorComponent);

const ColorHOCDemo = () => (
  <View style={styles.hocDemo}>
    <Text style={styles.demoTitle}>withColor HOC Example</Text>
    <ComponentWithColor label="Click to change color" />
    <Text style={styles.demoDescription}>
      The HOC adds color state and change functionality
    </Text>
  </View>
);

// Counter HOC Demo
const CounterComponent = ({ count, onIncrement, onDecrement, onReset, label }) => (
  <View style={styles.counterComponent}>
    <Text style={styles.counterLabel}>{label}</Text>
    <Text style={styles.counterValue}>{count}</Text>
    <View style={styles.counterButtons}>
      <Button title="+" onPress={onIncrement} color="#4CAF50" />
      <Button title="-" onPress={onDecrement} color="#F44336" />
      <Button title="Reset" onPress={onReset} color="#FF9800" />
    </View>
  </View>
);

const ComponentWithCounter = withCounter(CounterComponent);

const CounterHOCDemo = () => (
  <View style={styles.hocDemo}>
    <Text style={styles.demoTitle}>withCounter HOC Example</Text>
    <ComponentWithCounter label="Counter powered by HOC" />
    <Text style={styles.demoDescription}>
      The HOC adds counter state and methods
    </Text>
  </View>
);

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
    justifyContent: 'space-between',
  },
  demoSection: {
    marginBottom: 20,
  },
  hocDemo: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  demoDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  // Simple Component
  simpleComponent: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
  },
  componentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  componentMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  // Color Component
  colorComponent: {
    padding: 20,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  colorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  // Counter Component
  counterComponent: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    width: '100%',
  },
  counterLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  counterValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 12,
  },
  counterButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  // Structure
  structure: {
    backgroundColor: '#2d3748',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  structureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: 'white',
  },
  codeBlock: {
    color: '#90cdf4',
    fontSize: 10,
    fontFamily: 'monospace',
    lineHeight: 14,
  },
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

export default HOCComponent;