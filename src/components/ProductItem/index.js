import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

const ProductItem = ({ product, onPress }) => {
  // Destructuring the product object prop
  const { name, price, category, isAvailable } = product;

  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[
        styles.container,
        !isAvailable && styles.disabledContainer
      ]}
      disabled={!isAvailable}
    >
      <View style={styles.infoSection}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>{category}</Text>
      </View>
      
      <View style={styles.priceSection}>
        <Text style={styles.price}>${price}</Text>
        <View style={[
          styles.availabilityIndicator,
          isAvailable ? styles.available : styles.unavailable
        ]}>
          <Text style={styles.availabilityText}>
            {isAvailable ? 'In Stock' : 'Out of Stock'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductItem;