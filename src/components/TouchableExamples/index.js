import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TouchableHighlight, 
  TouchableWithoutFeedback,
  Alert 
} from 'react-native';
import styles from './styles';

/**
 * TOUCHABLE COMPONENTS
 * 
 * Theory:
 * - Demonstrates different touchable components in React Native
 * - Shows when to use each type of touchable component
 * - Explains feedback and visual effects
 * 
 * Touchable Components:
 * 1. TouchableOpacity - Fades on press (most common)
 * 2. TouchableHighlight - Shows underlay color
 * 3. TouchableWithoutFeedback - No visual feedback
 */
const TouchableExamples = () => {
  const [opacityPressCount, setOpacityPressCount] = useState(0);
  const [highlightPressCount, setHighlightPressCount] = useState(0);
  const [feedbackPressCount, setFeedbackPressCount] = useState(0);
  const [longPressCount, setLongPressCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>3. Touchable Components</Text>

      {/* TouchableOpacity - Most Commonly Used */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TouchableOpacity:</Text>
        <Text style={styles.description}>
          Fades when pressed - Most common for buttons
        </Text>
        
        <TouchableOpacity
          style={styles.opacityButton}
          onPress={() => {
            setOpacityPressCount(prev => prev + 1);
          }}
          activeOpacity={0.7} // Custom opacity value
        >
          <Text style={styles.buttonText}>
            Press Me! ({opacityPressCount} times)
          </Text>
        </TouchableOpacity>
      </View>

      {/* TouchableHighlight - Shows Underlay Color */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TouchableHighlight:</Text>
        <Text style={styles.description}>
          Shows underlay color - Good for list items
        </Text>
        
        <TouchableHighlight
          style={styles.highlightButton}
          onPress={() => {
            setHighlightPressCount(prev => prev + 1);
          }}
          underlayColor="#DDDDDD" // Color when pressed
        >
          <Text style={styles.buttonText}>
            Highlight Me! ({highlightPressCount} times)
          </Text>
        </TouchableHighlight>
      </View>

      {/* TouchableWithoutFeedback - No Visual Feedback */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TouchableWithoutFeedback:</Text>
        <Text style={styles.description}>
          No visual feedback - Use carefully!
        </Text>
        
        <TouchableWithoutFeedback
          onPress={() => {
            setFeedbackPressCount(prev => prev + 1);
            Alert.alert('Pressed', 'But you see no feedback!');
          }}
        >
          <View style={styles.feedbackButton}>
            <Text style={styles.buttonText}>
              Invisible Feedback! ({feedbackPressCount} times)
            </Text>
          </View>
        </TouchableWithoutFeedback>
      </View>

      {/* Long Press Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Long Press:</Text>
        <Text style={styles.description}>
          Press and hold for different action
        </Text>
        
        <TouchableOpacity
          style={styles.longPressButton}
          onPress={() => Alert.alert('Short Press', 'Normal tap detected')}
          onLongPress={() => {
            setLongPressCount(prev => prev + 1);
            Alert.alert('Long Press', 'Extra action triggered!');
          }}
          delayLongPress={500} // milliseconds
        >
          <Text style={styles.buttonText}>
            Press & Hold Me! ({longPressCount} long presses)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Multiple Touchables in Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Touchable Grid:</Text>
        <View style={styles.grid}>
          {['🔴 Red', '🟢 Green', '🔵 Blue', '🟡 Yellow'].map((color, index) => (
            <TouchableOpacity
              key={index}
              style={styles.gridItem}
              onPress={() => Alert.alert('Color Selected', color)}
            >
              <Text style={styles.gridText}>{color}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Theory Explanation */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>👆 Touchable Components Theory:</Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>TouchableOpacity</Text> - Fades on press (most common)
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>TouchableHighlight</Text> - Shows underlay color
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>TouchableWithoutFeedback</Text> - No visual feedback (use sparingly)
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>onLongPress</Text> - Handle long press gestures
        </Text>
      </View>
    </View>
  );
};

export default TouchableExamples;