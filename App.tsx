import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
  LogBox,
  Linking,
  StatusBar,
} from 'react-native';

// Import ViewPropTypes polyfill to fix PropTypes errors
import './src/utils/ViewPropTypesPolyfill';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';
import { MenuProvider } from 'react-native-popup-menu';
import RNUxcam from 'react-native-ux-cam';

// Config
import configureStore from './src/services/store/store';
import AppCrash from './src/services/appCrash/AppCrashContainer';
import BoxTrackingDelivery from './src/services/boxTrackingDelivery/BoxTrackingDelivery';

// Resources
import { getAssets } from './src/resources/assets/assets';
import { initTranslations } from './src/resources/locales/i18n';
import Color from './src/resources/values/Color';
import GlobalLoader from './src/modules/globalLoader/container/globalLoader.container';

// Navigation
import AppNavigator from './src/navigation/AppNavigator';
import Routing from './src/navigation/Routing';
import analytics from '@react-native-firebase/analytics';

import FastPassAlertAppContainer from './src/modules/fastPass/containers/FastPassAlertContainer';
import CmsBlockContainer from './src/modules/cms/CmsBlockContainer';

import { decode, encode } from 'base-64';
import Config from 'react-native-config';

import { setDynamicLoadingEnabled } from '@react-native-vector-icons/common';
setDynamicLoadingEnabled(false);


const { persistor, store } = configureStore();

RNUxcam.optIntoSchematicRecordings(); // Add this line to enable iOS screen recordings
const configuration = {
  userAppKey: Config.UX_CAM,
  enableAutomaticScreenNameTagging: true,
  //enableAdvancedGestureRecognition: boolean, // default is true
  enableImprovedScreenCapture: false, // for improved screen capture on Android
  //occlusions: UXCamOcclusion[],
};

RNUxcam.startWithConfiguration(configuration);

const App: React.FC = () => {
  const [isReady, setIsReady] = useState(false);

  // Ignore yellow box warnings
  useEffect(() => {
    LogBox.ignoreLogs([
      'Warning: Failed child context type: Invalid child context',
      'Warning: isMounted(...) is deprecated',
      'Setting a timer',
      'Module RCTImageLoader',
      'isMounted(...) is deprecated',
      'Require cycle:',
      'Remote debugger',
    ]);
  }, []);

  // Handle universal links
  const handleOpenURL = (url: string) => {
    if (__DEV__) {
      console.log('Universal link', url);
    }
    Routing.route(Routing.user, { url });
  };

  // Initialize app
  useEffect(() => {
    const initializeApp = async () => {
      setIsReady(false);
      
      // await analytics().setAnalyticsCollectionEnabled(false);
      
      if (!global.btoa) {
        global.btoa = encode;
      }
      if (!global.atob) {
        global.atob = decode;
      }
      
      // Handle initial URL
      const initialURL = await Linking.getInitialURL();
      if (initialURL !== null) {
        handleOpenURL(initialURL);
      }
      
      // Add event listener for URL changes
      const subscription = Linking.addEventListener('url', event => 
        handleOpenURL(event.url)
      );
      
      // TODO BEACONS
      //BluetoothSerial.on('bluetoothEnabled', () => startRangingBeacons());
      //BluetoothSerial.on('bluetoothDisabled', () => stopRangingBeacons());
      
      await initTranslations();
      console.log('Loading assets...');
      await getAssets();
      console.log('Assets loaded successfully');

      // RNUxcam.setUserProperty('cart_subtotal', '0');

      setIsReady(true);

      // Cleanup subscription on unmount
      return () => {
        subscription?.remove();
      };
    };

    initializeApp();
  }, []);

  const onBeforeLift = () => {
    // take some action before the gate lifts
  };

  if (!isReady) {
    return (
      <View style={styles.container}>
        <ActivityIndicator style={styles.indicator} color={Color.primary} />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} onBeforeLift={onBeforeLift}>
        <View style={{ flex: 1 }}>
          <MenuProvider>
            <StatusBar barStyle={'dark-content'}/>
            <AppCrash>
              {/* <Connectivity/> */}
              <GlobalLoader>
                <FastPassAlertAppContainer />
                <AppNavigator />
                <BoxTrackingDelivery />
                <CmsBlockContainer />
              </GlobalLoader>
            </AppCrash>
          </MenuProvider>
        </View>
      </PersistGate>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 160,
    height: 60,
    marginBottom: 10,
  },
});

export default App;
