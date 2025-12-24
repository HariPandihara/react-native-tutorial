import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// Stateful Component - manages its own state
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter: {count}</Text>
      <View style={styles.buttons}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Button title="Reset" onPress={() => setCount(0)} />
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>
    </View>
  );
};

// Stateless Component - receives data via props
const DisplayCount = ({ count }) => {
  return (
    <View style={styles.displayContainer}>
      <Text style={styles.displayText}>
        Current count is: {count}
      </Text>
      <Text style={styles.status}>
        {count > 10 ? 'High!' : count < 0 ? 'Negative!' : 'Normal'}
      </Text>
    </View>
  );
};

// Main component that uses both
const CounterExample = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.exampleContainer}>
      <Counter />
      <DisplayCount count={count} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  displayContainer: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  displayText: {
    fontSize: 16,
    textAlign: 'center',
  },
  status: {
    fontSize: 14,
    color: 'green',
    textAlign: 'center',
    marginTop: 5,
  },
  exampleContainer: {
    marginTop: 20,
  },
});

export default CounterExample;