import { View, Text } from 'react-native';

// Polyfill for ViewPropTypes which was removed in newer React Native versions
if (!View.propTypes) {
  View.propTypes = {};
}

if (!Text.propTypes) {
  Text.propTypes = {};
}

// Create ViewPropTypes object
const ViewPropTypes = {
  style: null, // This will be handled by the library's fallback
};

// Polyfill for react-native-router-flux compatibility
// Ensure Router is available globally
if (typeof global !== 'undefined') {
  global.ViewPropTypes = ViewPropTypes;
}

// Export for use in libraries
export { ViewPropTypes }; 