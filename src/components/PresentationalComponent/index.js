import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * PRESENTATIONAL COMPONENT - Lesson 2
 * 
 * Theory:
 * - Focuses on how things LOOK
 * - Receives data via props
 * - No business logic
 * - Easy to test and reuse
 */
const PresentationalComponent = () => {
  // Sample data (in real apps, this comes from container)
  const products = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
    { id: 2, name: 'Smartphone', price: 699.99, category: 'Electronics' },
    { id: 3, name: 'Headphones', price: 199.99, category: 'Audio' },
    { id: 4, name: 'Watch', price: 299.99, category: 'Wearables' },
  ];

  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    joinDate: '2024-01-15',
    status: 'Active',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>2. Presentational Component</Text>
      
      {/* Theory Section */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>What is a Presentational Component? 🎨</Text>
        <Text style={styles.theoryText}>
          • Focuses on UI appearance
        </Text>
        <Text style={styles.theoryText}>
          • Receives data via props (no data fetching)
        </Text>
        <Text style={styles.theoryText}>
          • No business logic
        </Text>
        <Text style={styles.theoryText}>
          • Easy to reuse and test
        </Text>
      </View>

      {/* Presentational Components in Action */}
      <View style={styles.demoSection}>
        <Text style={styles.sectionTitle}>UI Examples:</Text>
        
        {/* Product Card - Pure Presentational */}
        <View style={styles.componentGroup}>
          <Text style={styles.componentTitle}>Product Card Component:</Text>
          {products.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
            />
          ))}
        </View>

        {/* User Profile - Pure Presentational */}
        <View style={styles.componentGroup}>
          <Text style={styles.componentTitle}>User Profile Component:</Text>
          <UserProfile 
            user={user}
          />
        </View>

        {/* Stat Card - Pure Presentational */}
        <View style={styles.componentGroup}>
          <Text style={styles.componentTitle}>Stat Card Component:</Text>
          <View style={styles.statsContainer}>
            <StatCard 
              title="Total Sales"
              value="$12,450"
              icon="💰"
              color="#4CAF50"
            />
            <StatCard 
              title="Active Users"
              value="1,245"
              icon="👥"
              color="#2196F3"
            />
            <StatCard 
              title="Orders"
              value="89"
              icon="📦"
              color="#FF9800"
            />
          </View>
        </View>
      </View>

      {/* Explanation */}
      <View style={styles.explanation}>
        <Text style={styles.explanationTitle}>Presentational Component Features:</Text>
        <Text style={styles.explanationText}>• Only cares about UI</Text>
        <Text style={styles.explanationText}>• Receives props from parent</Text>
        <Text style={styles.explanationText}>• No state management</Text>
        <Text style={styles.explanationText}>• No API calls</Text>
        <Text style={styles.explanationText}>• Easy to style and customize</Text>
      </View>
    </View>
  );
};

// Pure Presentational Component 1: Product Card
const ProductCard = ({ product }) => {
  return (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productCategory}>{product.category}</Text>
      </View>
      <Text style={styles.productPrice}>${product.price}</Text>
    </View>
  );
};

// Pure Presentational Component 2: User Profile
const UserProfile = ({ user }) => {
  return (
    <View style={styles.userProfileCard}>
      <View style={styles.userAvatar}>
        <Text style={styles.avatarText}>
          {user.name.charAt(0)}
        </Text>
      </View>
      <View style={styles.userDetails}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <View style={styles.userMeta}>
          <Text style={styles.userMetaText}>Joined: {user.joinDate}</Text>
          <Text style={[styles.userMetaText, styles.userStatus]}>
            {user.status}
          </Text>
        </View>
      </View>
    </View>
  );
};

// Pure Presentational Component 3: Stat Card
const StatCard = ({ title, value, icon, color }) => {
  return (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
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
  demoSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  componentGroup: {
    marginBottom: 20,
  },
  componentTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#666',
  },
  // Product Card Styles
  productCard: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  productCategory: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  // User Profile Styles
  userProfileCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  userMeta: {
    flexDirection: 'row',
    marginTop: 8,
  },
  userMetaText: {
    fontSize: 12,
    color: '#666',
    marginRight: 12,
  },
  userStatus: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  // Stat Card Styles
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    borderLeftWidth: 4,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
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

export default PresentationalComponent;