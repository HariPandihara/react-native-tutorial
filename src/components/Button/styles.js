import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120,
    margin: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  // Primary Button Style
  primary: {
    backgroundColor: '#2196F3',
  },
  primaryText: {
    color: 'white',
  },
  // Secondary Button Style
  secondary: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  secondaryText: {
    color: '#2196F3',
  },
  // Danger Button Style
  danger: {
    backgroundColor: '#F44336',
  },
  dangerText: {
    color: 'white',
  },
  // Disabled State
  disabled: {
    backgroundColor: '#E0E0E0',
    borderColor: '#E0E0E0',
  },
});

export default styles;