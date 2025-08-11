import * as React from 'react';
import {
  StyleSheet,
  View,
  Text,
  PermissionsAndroid,
  Platform,
} from 'react-native';
// import {
//   addScreenshotListener,
//   removeScreenshotListener,
// } from 'react-native-detector';
import Routing from '../../../Routing';
import {LightBoxRGPD} from '../../lightBox/LightBoxTypes';

export default function App() {
  React.useEffect(() => {
    const requestPermission = async () => {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        {
          title: 'Get Read External Storage Access',
          message: 'get read external storage access for detecting screenshots',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
    };
    if (Platform.OS === 'android') requestPermission();
    const userDidScreenshot = () => {
      Routing.route(Routing.lightBoxRGPD, {
        typeRGPD: LightBoxRGPD.EMPLOYEE,
        callbackCancel: this._callbackCancelWifi,
        callbackSuccess: this._callbackSuccessWifi,
      });
    };
    // const eventEmitter = addScreenshotListener(userDidScreenshot);
    return () => {
      // removeScreenshotListener(eventEmitter);
    };
  }, []);

  return (
    <View/>
  );
}

/** Private Method **/
