import React, { useState, useEffect } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
// import UserCard from './UserCard'; // Presentational component

/**
 * CONTAINER COMPONENT - Lesson 1
 * 
 * Theory:
 * - Manages data and logic
 * - Fetches data from APIs
 * - Handles state
 * - Passes data to presentational components
 */
const ContainerComponent = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data - Container component handles data fetching
  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        const mockUsers = [
          { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
          { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' },
          { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Viewer' },
        ];
        setUsers(mockUsers);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle user actions
  const handleEditUser = (userId) => {
    console.log('Editing user:', userId);
    // Container handles business logic
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    // Container handles state updates
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>1. Container Component</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What is a Container Component? 📦</Text>
        <Text style={styles.theoryText}>
          • Manages data and business logic
        </Text>
        <Text style={styles.theoryText}>
          • Fetches data from APIs
        </Text>
        <Text style={styles.theoryText}>
          • Handles state and events
        </Text>
        <Text style={styles.theoryText}>
          • Passes data to presentational components
        </Text>
      </View>

      {/* Container Component Content */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>User Management System</Text>
        
        {/* Loading State */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2196F3" />
            <Text style={styles.loadingText}>Loading users...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <Button title="Retry" onPress={fetchUsers} color="#F44336" />
          </View>
        ) : (
          <>
            {/* Presentational Component - Receives data from container */}
            {/* <UserCard 
              users={users}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />
             */}
            <Text style={styles.infoText}>
              Total Users: {users.length}
            </Text>
            
            <Button 
              title="Refresh Users" 
              onPress={fetchUsers}
              color="#4CAF50"
            />
          </>
        )}
      </View>

      {/* Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>Container Component Responsibilities:</Text>
        <Text style={styles.explanationText}>1. Data fetching from APIs</Text>
        <Text style={styles.explanationText}>2. State management</Text>
        <Text style={styles.explanationText}>3. Business logic</Text>
        <Text style={styles.explanationText}>4. Event handling</Text>
        <Text style={styles.explanationText}>5. Pass data to child components</Text>
      </View>
    </View>
  );
};

// Presentational Component (Child of Container)
const UserCard = ({ users, onEdit, onDelete }) => {
  return (
    <View style={styles.userContainer}>
      {users.map(user => (
        <View key={user.id} style={styles.userCard}>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.userRole}>Role: {user.role}</Text>
          </View>
          <View style={styles.userActions}>
            <Button 
              title="Edit" 
              onPress={() => onEdit(user.id)}
              color="#FF9800"
            />
            <Button 
              title="Delete" 
              onPress={() => onDelete(user.id)}
              color="#F44336"
            />
          </View>
        </View>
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
  content: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffebee',
    borderRadius: 8,
  },
  errorText: {
    color: '#F44336',
    fontSize: 16,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 12,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  userContainer: {
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  userRole: {
    fontSize: 12,
    color: '#2196F3',
    marginTop: 4,
    fontWeight: 'bold',
  },
  userActions: {
    flexDirection: 'row',
    gap: 8,
  },
  explanation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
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
});

export default ContainerComponent;