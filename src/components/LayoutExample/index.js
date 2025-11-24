import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * LAYOUT - LESSON 3
 * 
 * What you'll learn:
 * 1. Positioning elements
 * 2. Margin and padding
 * 3. Width and height
 * 4. Real layout examples
 */
const LayoutExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>3. Layout & Positioning</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>Layout Basics 📏</Text>
        <Text style={styles.theoryText}>
          • margin: Space outside element
        </Text>
        <Text style={styles.theoryText}>
          • padding: Space inside element
        </Text>
        <Text style={styles.theoryText}>
          • position: Absolute vs relative
        </Text>
        <Text style={styles.theoryText}>
          • width/height: Size of elements
        </Text>
      </View>

      {/* Margin vs Padding Demo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Margin vs Padding:</Text>
        
        <View style={styles.marginPaddingDemo}>
          {/* Margin Example */}
          <View style={styles.demoItem}>
            <Text style={styles.demoLabel}>Margin (outside):</Text>
            <View style={styles.marginContainer}>
              <View style={styles.marginBox}>
                <Text style={styles.demoText}>Margin: 20</Text>
              </View>
            </View>
          </View>

          {/* Padding Example */}
          <View style={styles.demoItem}>
            <Text style={styles.demoLabel}>Padding (inside):</Text>
            <View style={styles.paddingContainer}>
              <View style={styles.paddingBox}>
                <Text style={styles.demoText}>Padding: 20</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Width and Height Demo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Width & Height:</Text>
        
        <View style={styles.sizeContainer}>
          <View style={[styles.sizeBox, styles.fixedSize]}>
            <Text style={styles.sizeText}>Fixed: 100x60</Text>
          </View>
          <View style={[styles.sizeBox, styles.percentageSize]}>
            <Text style={styles.sizeText}>Flex: 1</Text>
          </View>
        </View>
      </View>

      {/* Position Demo */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Position:</Text>
        
        <View style={styles.positionContainer}>
          <Text style={styles.positionLabel}>Relative Positioning:</Text>
          <View style={styles.relativeContainer}>
            <View style={[styles.positionBox, styles.relativeBox]}>
              <Text style={styles.positionText}>Relative</Text>
            </View>
          </View>

          <Text style={styles.positionLabel}>Absolute Positioning:</Text>
          <View style={styles.absoluteContainer}>
            <View style={[styles.positionBox, styles.absoluteBox]}>
              <Text style={styles.positionText}>Absolute</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Real Layout Example */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Real Layout Example:</Text>
        
        <View style={styles.cardLayout}>
          {/* Card Header */}
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Product Card</Text>
            <Text style={styles.cardPrice}>$99.99</Text>
          </View>
          
          {/* Card Body */}
          <View style={styles.cardBody}>
            <Text style={styles.cardDescription}>
              This is a product description showing how layout works in real examples.
            </Text>
          </View>
          
          {/* Card Footer */}
          <View style={styles.cardFooter}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>Add to Cart</Text>
            </View>
            <View style={[styles.button, styles.secondaryButton]}>
              <Text style={styles.buttonText}>Wishlist</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Layout Tips */}
      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>Layout Tips:</Text>
        <Text style={styles.tip}>• Use flex: 1 to fill available space</Text>
        <Text style={styles.tip}>• margin for spacing between elements</Text>
        <Text style={styles.tip}>• padding for spacing inside elements</Text>
        <Text style={styles.tip}>• Use percentages for responsive layouts</Text>
      </View>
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  // Margin vs Padding
  marginPaddingDemo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demoItem: {
    flex: 1,
    marginHorizontal: 8,
  },
  demoLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#666',
  },
  marginContainer: {
    backgroundColor: '#FFE0E0',
    padding: 10,
  },
  marginBox: {
    backgroundColor: '#FF6B6B',
    padding: 20,
    margin: 20, // This is margin
  },
  paddingContainer: {
    backgroundColor: '#E0FFE0',
    padding: 10,
  },
  paddingBox: {
    backgroundColor: '#4CAF50',
    padding: 20, // This is padding
    margin: 0,
  },
  demoText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Size Demo
  sizeContainer: {
    flexDirection: 'row',
    height: 80,
  },
  sizeBox: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 6,
  },
  fixedSize: {
    width: 100,
    height: 60,
    backgroundColor: '#2196F3',
  },
  percentageSize: {
    flex: 1,
    backgroundColor: '#FF9800',
  },
  sizeText: {
    color: 'white',
    fontWeight: 'bold',
  },
  // Position Demo
  positionContainer: {
    marginBottom: 10,
  },
  positionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#666',
  },
  relativeContainer: {
    height: 60,
    backgroundColor: '#f0f0f0',
    marginBottom: 16,
    justifyContent: 'center',
    paddingLeft: 20,
  },
  absoluteContainer: {
    height: 80,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderStyle: 'dashed',
  },
  positionBox: {
    width: 80,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  relativeBox: {
    backgroundColor: '#9C27B0',
  },
  absoluteBox: {
    backgroundColor: '#E91E63',
     position: 'relative',
    //  right: 20,
    //  top: 10,
  },
  positionText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  // Card Layout
  cardLayout: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
     flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  cardBody: {
    marginBottom: 16,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#f0f0f0',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  // Tips
  tips: {
    backgroundColor: '#fff3e0',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#E65100',
  },
  tip: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
});

export default LayoutExample;