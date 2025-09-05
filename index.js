/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import "react-native-gesture-handler";
import { setDynamicLoadingEnabled, isDynamicLoadingEnabled } from '@react-native-vector-icons/common';
setDynamicLoadingEnabled(false);

console.log(isDynamicLoadingEnabled, 'isDynamicLoadingEnabled');

// Проверяем, доступна ли функция
if (typeof setDynamicLoadingEnabled === 'function') {
    setDynamicLoadingEnabled(false);
    console.log('Dynamic loading disabled');
  } else {
    console.log('setDynamicLoadingEnabled not available');
  }

AppRegistry.registerComponent(appName, () => App);
