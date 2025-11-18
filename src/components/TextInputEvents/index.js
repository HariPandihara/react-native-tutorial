import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Alert } from 'react-native';
import styles from '../TextInputEvents/style';
// import styles from './styles';

/**
 * TEXTINPUT EVENTS COMPONENT
 * 
 * Theory:
 * - Demonstrates handling text input events
 * - Shows form validation techniques
 * - Explains different TextInput props for event handling
 * 
 * Key Events:
 * 1. onChangeText - When text changes
 * 2. onSubmitEditing - When user presses submit/return
 * 3. onFocus - When input gets focus
 * 4. onBlur - When input loses focus
 */
const TextInputEvents = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    bio: ''
  });
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  // Handle text changes
  const handleTextChange = (field, text) => {
    setFormData(prev => ({
      ...prev,
      [field]: text
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Handle focus events
  const handleFocus = (field) => {
    setFocusedField(field);
  };

  // Handle blur events
  const handleBlur = (field) => {
    setFocusedField(null);
    validateField(field, formData[field]);
  };

  // Handle submit
  const handleSubmit = () => {
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length === 0) {
      Alert.alert('Success!', 'Form submitted successfully');
      console.log('Form Data:', formData);
      // Reset form
      setFormData({ username: '', email: '', password: '', bio: '' });
    } else {
      setErrors(validationErrors);
      Alert.alert('Error', 'Please fix the form errors');
    }
  };

  // Field validation
  const validateField = (field, value) => {
    let error = '';
    
    switch (field) {
      case 'username':
        if (value.length < 3) error = 'Username must be at least 3 characters';
        break;
      case 'email':
        if (!value.includes('@')) error = 'Please enter a valid email';
        break;
      case 'password':
        if (value.length < 6) error = 'Password must be at least 6 characters';
        break;
    }
    
    if (error) {
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    
    if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }
    
    if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  // Character counter
  const getCharCount = (text) => {
    return `${text.length}/50`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>2. TextInput Events</Text>

      <ScrollView style={styles.formContainer}>
        {/* Username Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username:</Text>
          <TextInput
            style={[
              styles.textInput,
              focusedField === 'username' && styles.focusedInput,
              errors.username && styles.errorInput
            ]}
            placeholder="Enter username"
            value={formData.username}
            onChangeText={(text) => handleTextChange('username', text)}
            onFocus={() => handleFocus('username')}
            onBlur={() => handleBlur('username')}
            onSubmitEditing={() => console.log('Username submitted')}
          />
          {errors.username && (
            <Text style={styles.errorText}>{errors.username}</Text>
          )}
        </View>

        {/* Email Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={[
              styles.textInput,
              focusedField === 'email' && styles.focusedInput,
              errors.email && styles.errorInput
            ]}
            placeholder="Enter email"
            value={formData.email}
            onChangeText={(text) => handleTextChange('email', text)}
            onFocus={() => handleFocus('email')}
            onBlur={() => handleBlur('email')}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email && (
            <Text style={styles.errorText}>{errors.email}</Text>
          )}
        </View>

        {/* Password Field */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password:</Text>
          <TextInput
            style={[
              styles.textInput,
              focusedField === 'password' && styles.focusedInput,
              errors.password && styles.errorInput
            ]}
            placeholder="Enter password"
            value={formData.password}
            onChangeText={(text) => handleTextChange('password', text)}
            onFocus={() => handleFocus('password')}
            onBlur={() => handleBlur('password')}
            secureTextEntry
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password}</Text>
          )}
        </View>

        {/* Bio Field with Character Counter */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Bio: <Text style={styles.charCount}>
              {getCharCount(formData.bio)}
            </Text>
          </Text>
          <TextInput
            style={[
              styles.textArea,
              focusedField === 'bio' && styles.focusedInput
            ]}
            placeholder="Tell us about yourself..."
            value={formData.bio}
            onChangeText={(text) => handleTextChange('bio', text)}
            onFocus={() => handleFocus('bio')}
            onBlur={() => handleBlur('bio')}
            multiline
            numberOfLines={4}
            maxLength={50}
          />
        </View>

        {/* Live Preview */}
        <View style={styles.previewSection}>
          <Text style={styles.sectionTitle}>Live Preview:</Text>
          <View style={styles.previewBox}>
            <Text style={styles.previewText}>
              Username: {formData.username || 'Not entered'}
            </Text>
            <Text style={styles.previewText}>
              Email: {formData.email || 'Not entered'}
            </Text>
            <Text style={styles.previewText}>
              Password: {'*'.repeat(formData.password.length) || 'Not entered'}
            </Text>
            <Text style={styles.previewText}>
              Bio: {formData.bio || 'Not entered'}
            </Text>
          </View>
        </View>

        {/* Submit Button */}
        <View style={styles.submitSection}>
          <Text 
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            📨 Submit Form
          </Text>
        </View>
      </ScrollView>

      {/* Theory Explanation */}
      <View style={styles.theoryBox}>
        <Text style={styles.theoryTitle}>⌨️ TextInput Events Theory:</Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>onChangeText</Text> - Called on every text change
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>onSubmitEditing</Text> - When user presses return
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>onFocus/onBlur</Text> - Track input focus state
        </Text>
        <Text style={styles.theoryText}>
          • <Text style={{ fontWeight: 'bold' }}>Validation</Text> - Real-time form validation
        </Text>
      </View>
    </View>
  );
};

export default TextInputEvents;