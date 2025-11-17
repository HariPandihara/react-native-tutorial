import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

const Container = ({ title, children, style }) => {
  return (
    <View style={[styles.container, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {children}
    </View>
  );
};

export default Container;