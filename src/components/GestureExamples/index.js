import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  PanResponder, 
  Animated, 
  ScrollView,
  Dimensions 
} from 'react-native';
import styles from './style';
// import styles from './styles';

/**
 * GESTURE EXAMPLES COMPONENT
 * 
 * Theory:
 * - Demonstrates advanced gesture handling in React Native
 * - Shows how to use PanResponder for complex gestures
 * - Explains animated gestures and touch tracking
 * 
 * Key Concepts:
 * 1. PanResponder - For drag, swipe, and pan gestures
 * 2. Animated API - For smooth animations with gestures
 * 3. Gesture State - Tracking gesture information
 * 4. Touch Events - Advanced touch handling
 */
const GestureExamples = () => {
  const [gestureLog, setGestureLog] = useState([]);
  const [touchPosition, setTouchPosition] = useState({ x: 0, y: 0 });
  const pan = useRef(new Animated.ValueXY()).current;
  const scale = useRef(new Animated.Value(1)).current;
  const { width: screenWidth } = Dimensions.get('window');

  // Add log entry
  const addLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setGestureLog(prev => [
      `${timestamp}: ${message}`,
      ...prev.slice(0, 10) // Keep only last 10 entries
    ]);
  };

  // PanResponder for draggable box
  const panResponder = useRef(
    PanResponder.create({
      // Ask to be the responder
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      // When gesture starts
      onPanResponderGrant: () => {
        pan.setOffset({
          x: pan.x._value,
          y: pan.y._value
        });
        pan.setValue({ x: 0, y: 0 });
        addLog('🎯 Gesture started - Dragging box');
      },

      // When moving
      onPanResponderMove: Animated.event([
        null,
        { dx: pan.x, dy: pan.y }
      ], { useNativeDriver: false }),

      // When gesture ends
      onPanResponderRelease: () => {
        pan.flattenOffset();
        addLog('✅ Gesture ended - Box released');
      },

      // When another component takes over
      onPanResponderTerminate: () => {
        addLog('❌ Gesture terminated');
      }
    })
  ).current;

  // Pinch to zoom gesture
  const pinchResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        addLog('🔍 Pinch gesture started');
      },

      onPanResponderMove: (evt, gestureState) => {
        // Simple scale based on movement
        if (gestureState.numberActiveTouches === 2) {
          const newScale = Math.max(0.5, Math.min(2, 1 + gestureState.dx * 0.01));
          scale.setValue(newScale);
        }
      },

      onPanResponderRelease: () => {
        addLog('✅ Pinch gesture ended');
        // Spring back to original scale
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 3
        }).start();
      }
    })
  ).current;

  // Simple touch tracking
  const touchResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      
      onPanResponderMove: (evt, gestureState) => {
        const { locationX, locationY } = gestureState;
        setTouchPosition({ x: locationX, y: locationY });
      },

      onPanResponderRelease: () => {
        addLog('👆 Touch released');
        setTimeout(() => setTouchPosition({ x: 0, y: 0 }), 1000);
      }
    })
  ).current;

  // Reset draggable box
  const resetBox = () => {
    Animated.spring(pan, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
      friction: 5
    }).start();
    addLog('🔄 Box position reset');
  };

  // Swipe detection
  const swipeResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderRelease: (evt, gestureState) => {
        const { dx, dy, vx, vy } = gestureState;
        
        // Detect swipe direction
        if (Math.abs(dx) > Math.abs(dy)) {
          // Horizontal swipe
          if (dx > 50) {
            addLog('➡️ Right swipe detected');
          } else if (dx < -50) {
            addLog('⬅️ Left swipe detected');
          }
        } else {
          // Vertical swipe
          if (dy > 50) {
            addLog('⬇️ Down swipe detected');
          } else if (dy < -50) {
            addLog('⬆️ Up swipe detected');
          }
        }

        // Swipe velocity
        if (Math.abs(vx) > 1.5 || Math.abs(vy) > 1.5) {
          addLog('💨 Fast swipe!');
        }
      }
    })
  ).current;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>4. Advanced Gestures</Text>

      {/* Draggable Box with PanResponder */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Draggable Box (PanResponder):</Text>
        <Text style={styles.description}>
          Drag this box around - Uses PanResponder for smooth dragging
        </Text>
        
        <View style={styles.dragContainer}>
          <Animated.View
            style={[
              styles.draggableBox,
              {
                transform: [
                  { translateX: pan.x },
                  { translateY: pan.y }
                ]
              }
            ]}
            {...panResponder.panHandlers}
          >
            <Text style={styles.boxText}>Drag Me!</Text>
          </Animated.View>
        </View>
        
        <Text style={styles.resetButton} onPress={resetBox}>
          🔄 Reset Box Position
        </Text>
      </View>

      {/* Pinch to Zoom */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pinch to Zoom:</Text>
        <Text style={styles.description}>
          Use two fingers to pinch and zoom (simulated)
        </Text>
        
        <View style={styles.zoomContainer}>
          <Animated.View
            style={[
              styles.zoomBox,
              {
                transform: [{ scale: scale }]
              }
            ]}
            {...pinchResponder.panHandlers}
          >
            <Text style={styles.boxText}>Pinch Me!</Text>
          </Animated.View>
        </View>
      </View>

      {/* Touch Tracking */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Touch Position Tracking:</Text>
        <Text style={styles.description}>
          Touch and move to see coordinates
        </Text>
        
        <View 
          style={styles.touchArea}
          {...touchResponder.panHandlers}
        >
          <Text style={styles.touchText}>
            {touchPosition.x > 0 ? 
              `X: ${touchPosition.x.toFixed(0)}, Y: ${touchPosition.y.toFixed(0)}` : 
              'Touch and move here'
            }
          </Text>
          
          {touchPosition.x > 0 && (
            <View 
              style={[
                styles.touchIndicator,
                { left: touchPosition.x - 15, top: touchPosition.y - 15 }
              ]}
            />
          )}
        </View>
      </View>

      {/* Swipe Detection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Swipe Detection:</Text>
        <Text style={styles.description}>
          Swipe in any direction to detect gesture
        </Text>
        
        <View 
          style={styles.swipeArea}
          {...swipeResponder.panHandlers}
        >
          <Text style={styles.swipeText}>
            ← Swipe any direction →
          </Text>
          <Text style={styles.swipeSubtext}>
            (Left, Right, Up, Down)
          </Text>
        </View>
      </View>

      {/* Gesture Log */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gesture Log:</Text>
        <ScrollView style={styles.logContainer}>
          {gestureLog.map((log, index) => (
            <Text key={index} style={styles.logText}>
              {log}
            </Text>
          ))}
          {gestureLog.length === 0 && (
            <Text style={styles.emptyLog}>
              Perform gestures to see logs here...
            </Text>
          )}
        </ScrollView>
        
        <Text 
          style={styles.clearButton}
          onPress={() => setGestureLog([])}
        >
          🗑️ Clear Logs
        </Text>
      </View>

      {/* Theory Explanation */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>👌 Advanced Gestures Theory:</Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>PanResponder</Text> - Handles complex gestures (drag, swipe, pan)
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Animated API</Text> - Smooth animations combined with gestures
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Gesture State</Text> - Contains dx, dy, velocity, touch count
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>useNativeDriver</Text> - Better performance for animations
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Swipe Detection</Text> - Based on distance and velocity
        </Text>
      </View>
    </View>
  );
};

export default GestureExamples;