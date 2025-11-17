import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

const UserCard = ({ 
  name = 'Unknown User', 
  email = 'No email provided', 
  age = 0, 
  isOnline = false, 
  avatar = '👤',
  onPress 
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatar}>{avatar}</Text>
        <View style={[
          styles.statusIndicator, 
          isOnline ? styles.online : styles.offline
        ]} />
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
        <Text style={styles.age}>Age: {age}</Text>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={[
          styles.statusText,
          isOnline ? styles.onlineText : styles.offlineText
        ]}>
          {isOnline ? 'Online' : 'Offline'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default UserCard;