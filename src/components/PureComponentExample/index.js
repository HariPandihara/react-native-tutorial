import React, { useState, memo, PureComponent } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

/**
 * PURE COMPONENT - Lesson 6
 * 
 * Theory:
 * - Pure components only re-render when props change
 * - Performance optimization
 * - Uses shallow comparison
 */
const PureComponentExample = () => {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'John', age: 25 });
  const [theme, setTheme] = useState('light');

  const increment = () => setCount(count + 1);
  const updateUser = () => {
    // Same object reference - won't trigger re-render in pure component
    user.age += 1;
    setUser({ ...user });
  };
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <View style={[styles.container, theme === 'dark' && styles.darkContainer]}>
      <Text style={[styles.title, theme === 'dark' && styles.darkText]}>
        6. Pure Component
      </Text>
      
      {/* Theory Section */}
      <View style={[styles.theoryBox, theme === 'dark' && styles.darkTheoryBox]}>
        <Text style={[styles.theoryTitle, theme === 'dark' && styles.darkText]}>
          What is a Pure Component? ⚡
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Only re-renders when props/state change
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Performance optimization
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Uses shallow comparison
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Prevents unnecessary re-renders
        </Text>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Text style={[styles.controlTitle, theme === 'dark' && styles.darkText]}>
          Try these actions:
        </Text>
        
        <View style={styles.buttonGroup}>
          <Button 
            title={`Count: ${count}`}
            onPress={increment}
            color="#4CAF50"
          />
          <Button 
            title="Update User Age"
            onPress={updateUser}
            color="#2196F3"
          />
          <Button 
            title={`Theme: ${theme}`}
            onPress={toggleTheme}
            color="#FF9800"
          />
        </View>
      </View>

      {/* Component Comparison */}
      <View style={styles.comparisonSection}>
        <Text style={[styles.sectionTitle, theme === 'dark' && styles.darkText]}>
          Component Comparison:
        </Text>
        
        <View style={styles.componentsGrid}>
          {/* Regular Component */}
          <View style={[styles.componentBox, theme === 'dark' && styles.darkBox]}>
            <Text style={[styles.componentTitle, theme === 'dark' && styles.darkText]}>
              Regular Component
            </Text>
            <RegularComponent 
              count={count}
              user={user}
              theme={theme}
            />
            <Text style={[styles.componentNote, theme === 'dark' && styles.darkText]}>
              Re-renders on every parent render
            </Text>
          </View>

          {/* Pure Component */}
          <View style={[styles.componentBox, theme === 'dark' && styles.darkBox]}>
            <Text style={[styles.componentTitle, theme === 'dark' && styles.darkText]}>
              Pure Component
            </Text>
            <PureComponentMemo 
              count={count}
              user={user}
              theme={theme}
            />
            <Text style={[styles.componentNote, theme === 'dark' && styles.darkText]}>
              Only re-renders when props change
            </Text>
          </View>
        </View>
      </View>

      {/* Live Demo */}
      <View style={[styles.demoSection, theme === 'dark' && styles.darkSection]}>
        <Text style={[styles.sectionTitle, theme === 'dark' && styles.darkText]}>
          Live Demo: List Items
        </Text>
        
        <View style={styles.listDemo}>
          <Text style={[styles.demoDescription, theme === 'dark' && styles.darkText]}>
            Regular List (re-renders all items):
          </Text>
          <RegularList count={count} />
          
          <Text style={[styles.demoDescription, theme === 'dark' && styles.darkText]}>
            Pure List (re-renders only changed items):
          </Text>
          <PureList count={count} />
        </View>
      </View>

      {/* Simple Explanation */}
      <View style={[styles.explanation, theme === 'dark' && styles.darkExplanation]}>
        <Text style={[styles.explanationTitle, theme === 'dark' && styles.darkText]}>
          When to Use Pure Components:
        </Text>
        <Text style={[styles.explanationText, theme === 'dark' && styles.darkText]}>
          ✅ When props rarely change
        </Text>
        <Text style={[styles.explanationText, theme === 'dark' && styles.darkText]}>
          ✅ For performance optimization
        </Text>
        <Text style={[styles.explanationText, theme === 'dark' && styles.darkText]}>
          ✅ In lists with many items
        </Text>
        <Text style={[styles.explanationText, theme === 'dark' && styles.darkText]}>
          ❌ When props change frequently
        </Text>
        <Text style={[styles.explanationText, theme === 'dark' && styles.darkText]}>
          ❌ When using complex objects
        </Text>
      </View>

      {/* Render Counter */}
      <Text style={[styles.renderCounter, theme === 'dark' && styles.darkText]}>
        Parent rendered: {count} times
      </Text>
    </View>
  );
};

// =============== COMPONENT DEFINITIONS ===============

// Regular Component (re-renders often)
const RegularComponent = ({ count, user, theme }) => {
  const [renders, setRenders] = useState(0);
  
  React.useEffect(() => {
    setRenders(prev => prev + 1);
  });
  
  return (
    <View style={[styles.regularComp, theme === 'dark' && styles.darkRegular]}>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        Count: {count}
      </Text>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        User: {user.name}, Age: {user.age}
      </Text>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        Re-renders: {renders}
      </Text>
    </View>
  );
};

// Pure Component using memo (optimized)
const PureComponentMemo = memo(({ count, user, theme }) => {
  const [renders, setRenders] = useState(0);
  
  React.useEffect(() => {
    setRenders(prev => prev + 1);
  });
  
  return (
    <View style={[styles.pureComp, theme === 'dark' && styles.darkPure]}>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        Count: {count}
      </Text>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        User: {user.name}, Age: {user.age}
      </Text>
      <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
        Re-renders: {renders}
      </Text>
    </View>
  );
});

// Class-based PureComponent (alternative)
class PureComponentClass extends PureComponent {
  render() {
    const { count, user, theme } = this.props;
    
    return (
      <View style={[styles.pureComp, theme === 'dark' && styles.darkPure]}>
        <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
          Count: {count}
        </Text>
        <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
          User: {user.name}, Age: {user.age}
        </Text>
        <Text style={[styles.compText, theme === 'dark' && styles.darkText]}>
          (PureComponent Class)
        </Text>
      </View>
    );
  }
}

// List Demo Components
const RegularList = ({ count }) => {
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
  
  return (
    <View style={styles.listContainer}>
      {items.map((item, index) => (
        <View key={index} style={styles.listItem}>
          <Text style={styles.listText}>{item}</Text>
          <Text style={styles.listCount}>Parent count: {count}</Text>
        </View>
      ))}
    </View>
  );
};

const PureListItem = memo(({ item, count }) => {
  return (
    <View style={styles.listItem}>
      <Text style={styles.listText}>{item}</Text>
      <Text style={styles.listCount}>Parent count: {count}</Text>
    </View>
  );
});

const PureList = ({ count }) => {
  const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
  
  return (
    <View style={styles.listContainer}>
      {items.map((item, index) => (
        <PureListItem 
          key={index} 
          item={item} 
          count={count} 
        />
      ))}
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
  darkContainer: {
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 16,
  },
  darkText: {
    color: 'white',
  },
  theoryBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  darkTheoryBox: {
    backgroundColor: '#2d3748',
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
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comparisonSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  componentsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  componentBox: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  darkBox: {
    backgroundColor: '#2d3748',
  },
  componentTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  componentNote: {
    fontSize: 10,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  regularComp: {
    backgroundColor: '#FFEBEE',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  darkRegular: {
    backgroundColor: '#4a1f1f',
  },
  pureComp: {
    backgroundColor: '#E8F5E8',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  darkPure: {
    backgroundColor: '#1f4a1f',
  },
  compText: {
    fontSize: 10,
    color: '#333',
    marginBottom: 4,
  },
  demoSection: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  darkSection: {
    backgroundColor: '#2d3748',
  },
  listDemo: {
    marginTop: 8,
  },
  demoDescription: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#666',
  },
  listContainer: {
    marginBottom: 16,
  },
  listItem: {
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
    marginBottom: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listText: {
    fontSize: 12,
    color: '#333',
  },
  listCount: {
    fontSize: 10,
    color: '#666',
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  darkExplanation: {
    backgroundColor: '#2d3748',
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
  renderCounter: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default PureComponentExample;