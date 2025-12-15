import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

/**
 * STATE vs STATELESS COMPONENTS - Lesson 4
 * 
 * Theory:
 * - Stateful: Has internal state (data that changes)
 * - Stateless: No internal state, only props
 */
const StateStatelessComponent = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, theme === 'dark' && styles.darkContainer]}>
      <Text style={[styles.title, theme === 'dark' && styles.darkText]}>
        4. Stateful vs Stateless Components
      </Text>
      
      {/* Theory Section */}
      <View style={[styles.theoryBox, theme === 'dark' && styles.darkTheoryBox]}>
        <Text style={[styles.theoryTitle, theme === 'dark' && styles.darkText]}>
          What's the Difference? 🔄
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • <Text style={styles.bold}>Stateful:</Text> Has internal state
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • <Text style={styles.bold}>Stateless:</Text> No internal state
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Stateful uses useState hook
        </Text>
        <Text style={[styles.theoryText, theme === 'dark' && styles.darkText]}>
          • Stateless only uses props
        </Text>
      </View>

      {/* Parent Component (Stateful) */}
      <View style={[styles.section, theme === 'dark' && styles.darkSection]}>
        <Text style={[styles.sectionTitle, theme === 'dark' && styles.darkText]}>
          Stateful Component (Parent)
        </Text>
        <Text style={[styles.description, theme === 'dark' && styles.darkText]}>
          This component has state: theme = "{theme}"
        </Text>
        
        <Button 
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Theme`}
          onPress={toggleTheme}
          color={theme === 'light' ? '#2196F3' : '#FF9800'}
        />
      </View>

      {/* Stateless Child Components */}
      <View style={styles.componentsRow}>
        {/* Stateless Component 1 */}
        <StatelessCard 
          title="Welcome Card"
          message="Hello from stateless component!"
          icon="👋"
          theme={theme}
        />
        
        {/* Stateless Component 2 */}
        <StatelessCard 
          title="Info Card"
          message="I receive data via props"
          icon="ℹ️"
          theme={theme}
        />
        
        {/* Stateless Component 3 */}
        <StatelessCard 
          title="Status Card"
          message="No state, only props!"
          icon="✅"
          theme={theme}
        />
      </View>

      {/* Counter Example */}
      <View style={[styles.section, theme === 'dark' && styles.darkSection]}>
        <Text style={[styles.sectionTitle, theme === 'dark' && styles.darkText]}>
          Stateful Counter Example
        </Text>
        <CounterExample />
      </View>

      {/* Simple Explanation */}
      <View style={[styles.explanation, theme === 'dark' && styles.darkExplanation]}>
        <Text style={[styles.explanationTitle, theme === 'dark' && styles.darkText]}>
          Key Differences:
        </Text>
        <View style={styles.comparison}>
          <View style={styles.comparisonColumn}>
            <Text style={[styles.comparisonTitle, theme === 'dark' && styles.darkText]}>
              Stateful 🔥
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Uses useState
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Data changes
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Interactive
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Example: Counter
            </Text>
          </View>
          
          <View style={styles.comparisonColumn}>
            <Text style={[styles.comparisonTitle, theme === 'dark' && styles.darkText]}>
              Stateless ❄️
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • No useState
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Static data
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Display only
            </Text>
            <Text style={[styles.comparisonText, theme === 'dark' && styles.darkText]}>
              • Example: Card
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// Stateless Component (Child)
const StatelessCard = ({ title, message, icon, theme }) => {
  return (
    <View style={[styles.statelessCard, theme === 'dark' && styles.darkCard]}>
      <Text style={[styles.cardIcon, theme === 'dark' && styles.darkText]}>
        {icon}
      </Text>
      <Text style={[styles.cardTitle, theme === 'dark' && styles.darkText]}>
        {title}
      </Text>
      <Text style={[styles.cardMessage, theme === 'dark' && styles.darkText]}>
        {message}
      </Text>
    </View>
  );
};

// Stateful Component Example
const CounterExample = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.counterContainer}>
      <Text style={styles.counterValue}>{count}</Text>
      <View style={styles.counterButtons}>
        <Button 
          title="Increase +"
          onPress={() => setCount(count + 1)}
          color="#4CAF50"
        />
        <Button 
          title="Decrease -"
          onPress={() => setCount(count - 1)}
          color="#F44336"
        />
        <Button 
          title="Reset"
          onPress={() => setCount(0)}
          color="#FF9800"
        />
      </View>
      <Text style={styles.counterNote}>
        This is a stateful component (uses useState)
      </Text>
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
  bold: {
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  darkSection: {
    backgroundColor: '#2d3748',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  componentsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statelessCard: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  darkCard: {
    backgroundColor: '#2d3748',
  },
  cardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  cardMessage: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
  counterContainer: {
    alignItems: 'center',
  },
  counterValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 12,
  },
  counterButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  counterNote: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 8,
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  darkExplanation: {
    backgroundColor: '#2d3748',
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
    textAlign: 'center',
  },
  comparison: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  comparisonColumn: {
    flex: 1,
    paddingHorizontal: 8,
  },
  comparisonTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2196F3',
    textAlign: 'center',
  },
  comparisonText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 4,
  },
});

export default StateStatelessComponent;