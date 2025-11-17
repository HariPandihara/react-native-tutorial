import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import UserCard from '../components/UserCard';
import ProductItem from '../components/ProductItem';
import CustomButton from '../components/Button';
import Container from '../components/Container';

const PropsExampleScreen = () => {
  const [message, setMessage] = useState('');

  // Sample data
  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      age: 28,
      isOnline: true,
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 25,
      isOnline: false,
      avatar: '👩‍💻'
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      age: 32,
      isOnline: true,
      avatar: '👨‍🎤'
    },
     {
      id: 4,
      name: 'Jeya Velu',
      email: 'bob@example.com',
      age: 35,
      isOnline: true,
      avatar: '👨‍🎤'
    }
  ];

  const products = [
    {
      id: 1,
      name: 'iPhone 14',
      price: 999,
      category: 'Electronics',
      isAvailable: true
    },
    {
      id: 2,
      name: 'MacBook Pro',
      price: 1999,
      category: 'Computers',
      isAvailable: true
    },
    {
      id: 3,
      name: 'AirPods',
      price: 179,
      category: 'Accessories',
      isAvailable: false
    }
  ];

  const handleButtonPress = (buttonName) => {
    setMessage(`You pressed: ${buttonName}`);
  };

  const handleUserPress = (userName) => {
    setMessage(`Selected user: ${userName}`);
  };

  const handleProductPress = (productName, price) => {
    setMessage(`Added to cart: ${productName} - $${price}`);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>
        🔧 Props Examples
      </Text>

      {/* Message Display */}
      {message ? (
        <Container style={{ backgroundColor: '#e3f2fd', marginBottom: 20 }}>
          <Text style={{ textAlign: 'center', color: '#1976d2', fontWeight: 'bold' }}>
            {message}
          </Text>
        </Container>
      ) : null}

      {/* Example 1: Basic Props */}
      <Container title="1. Basic Props - User Cards">
        {users.map(user => (
          <UserCard
            key={user.id}
            name={user.name}
            email={user.email}
            age={user.age}
            isOnline={user.isOnline}
            avatar={user.avatar}
            onPress={() => handleUserPress(user.name)}
          />
        ))}
      </Container>

      {/* Example 2: Object Props */}
      <Container title="2. Object Props - Product Items">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product} // Passing entire object as prop
            onPress={() => handleProductPress(product.name, product.price)}
          />
        ))}
      </Container>

      {/* Example 3: Function Props */}
      <Container title="3. Function Props - Buttons">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>
          <CustomButton
            title="Primary Button"
            onPress={() => handleButtonPress('Primary')}
            type="primary"
          />
          <CustomButton
            title="Secondary Button"
            onPress={() => handleButtonPress('Secondary')}
            type="secondary"
          />
          <CustomButton
            title="Danger Button"
            onPress={() => handleButtonPress('Danger')}
            type="danger"
          />
          <CustomButton
            title="Disabled Button"
            onPress={() => handleButtonPress('Disabled')}
            type="primary"
            disabled={true}
          />
        </View>
      </Container>

      {/* Example 4: Children Prop */}
      <Container title="4. Children Prop">
        <Container>
          <Text style={{ textAlign: 'center', fontStyle: 'italic', color: '#666' }}>
            This content is passed as {'{children}'} prop!
          </Text>
          <Text style={{ textAlign: 'center', marginTop: 10 }}>
            The Container component wraps whatever you put between its tags.
          </Text>
        </Container>
      </Container>

      {/* Example 5: Default Props */}
      <Container title="5. Default Props">
        <UserCard 
          name="Guest User" 
          // email, age, isOnline not provided - will use defaults
          onPress={() => handleUserPress('Guest User')}
        />
      </Container>
    </ScrollView>
  );
};

export default PropsExampleScreen;