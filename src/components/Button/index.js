import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import styles from './styles';

const CustomButton = ({ 
  title, 
  onPress, 
  type = 'primary', 
  disabled = false,
  loading = false 
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[type], // Dynamic style based on type prop
        disabled && styles.disabled
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text style={[
          styles.buttonText,
          styles[`${type}Text`]
        ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;