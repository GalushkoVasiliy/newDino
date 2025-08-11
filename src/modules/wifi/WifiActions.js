import React from 'react';
import {Platform} from 'react-native';
// import DeviceSettings from 'react-native-device-settings';
// import WifiManagerAndroid from 'react-native-android-wifi';
// import {NativeModules} from 'react-native';
// import WifiManagerIOS2 from "react-native-wifi-reborn";

// const WifiSingularManager = NativeModules.WifiSingularManager;

// Managers
import * as Permission from 'utils/managers/permissions/PermissionManager';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import Types from './WifiTypes';
import {getWifiUrl, getWifiUrlConfirmation} from '../../services/api/API';
// import {setLoadingState} from '../home/HomeActions';
// import Tags from '../../services/api/Tags';


export const apiGetWifiUrl = (props) => async(dispatch) => {

  dispatch(setWifiDataState({prop: 'isLoadingWifi', value: true}));


  await dispatch(getWifiUrl(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetWifiUrl - Error: ', response);
      dispatch({ type: Types.GET_WIFI_URL_FAILED });

      const { code, message } = response;

      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);


      dispatch(setWifiDataState({prop: 'isLoadingWifi', value: false}));


    },
    async (tag, response) => {
      if (__DEV__) console.log('apiGetWifiUrl - Success: ', response);
      dispatch({
        type: Types.GET_WIFI_URL_SUCCESS,
        payload: response
      });

      await dispatch(apiGetWifiUrlConfirmation())
      dispatch(setWifiDataState({prop: 'isLoadingWifi', value: false}));
    }
  ));

};

export const apiGetWifiUrlConfirmation = () => async(dispatch) => {

  dispatch(setWifiDataState({prop: 'isLoadingWifi', value: true}));

  await dispatch(getWifiUrlConfirmation(
    (tag, response) => {
      if (__DEV__) console.log('apiGetWifiUrlConfirmation - Error: ', response);
      dispatch({ type: Types.GET_WIFI_URL_CONFIRMATION_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetWifiUrlConfirmation - Success: ', response);
      dispatch({
        type: Types.GET_WIFI_URL_CONFIRMATION_SUCCESS,
        payload: response
      });
    }
  ));

  dispatch(setWifiDataState({prop: 'isLoadingWifi', value: false}));
};

export const setWifiDataState = ({ prop, value }) => ({
  type: Types.SET_DATA_WIFI,
  payload: { prop, value }
});

export const getApiAvailable = (callbackError, callbackSuccess) => {
  /*
  WifiManagerIOS.isApiAvailable( (available) => {
    // Not available in the device version
    if (!available) {
      if (callbackError) {callbackError()}
      return;
    }

    // Device version available
    if (callbackSuccess) {callbackSuccess()}
  })
  */
  if (callbackSuccess) {callbackSuccess()}
};

export const getWifiEnabled = (showErrorAlert, callbackError, callbackSuccess) => {

  // iOS
  if (Platform.OS === 'ios') {
    if (callbackSuccess) {callbackSuccess()}
    return;
  }

  // Android
  WifiManagerAndroid.isEnabled((isEnabled) => {
    if (!isEnabled) {
      if (__DEV__) console.log("Wifi is DISABLED");

      if (!showErrorAlert) {  // Don't show alert
        if (callbackError) {callbackError()}
        return;
      }

      DialogManager.singleAlertTwoButtons(
        strings('wifi.titleDisabled'),
        strings('wifi.wifiDisabled'),
        strings('button.cancel'),
        strings('button.settings'),
        () => {
          Routing.pop();
          if (callbackError) {callbackError()}
        },
        () => {
          openSettings();
        }
      );
      return;
    }

    if (__DEV__) console.log("Wifi is ENABLED");
    if (callbackSuccess) {callbackSuccess()}
  });
};

export const getWifiList = (ssid, newSsid, callbackError, callbackSuccess) => {

  // iOS
  if (Platform.OS === 'ios') {
    if (callbackSuccess) {callbackSuccess(newSsid)}
    return;
  }

  // Android
  WifiManagerAndroid.loadWifiList((wifiStringList) => {
      const wifiArray = JSON.parse(wifiStringList);
      if (__DEV__) console.log('WIFI List:', wifiArray);

      let exist = false;
      let existNewSsid = false;

      wifiArray.map((item) => {
        if ( item.SSID === ssid){
          exist = true
        }
        if ( item.SSID === newSsid){
          existNewSsid = true
        }
      });

      if (existNewSsid) {
        if (__DEV__) console.log("WIFI", newSsid, ' exists into List');
        wifiRemoveSsid(ssid);
        if (callbackSuccess) {callbackSuccess(newSsid)}
        return
      }

      if (exist) {
        if (__DEV__) console.log("WIFI", ssid, ' exists into List');
        wifiRemoveSsid(ssid);
        if (callbackSuccess) {callbackSuccess(ssid)}
      }
    },
    (error) => {
      if (__DEV__) console.log('WIFI List error:', error);
      if (callbackError) {callbackError()}
    }
  );
};

export const getWifiPermission = async(callbackError, callbackSuccess) => {

  // iOS
  if (Platform.OS === 'ios') {
    if (callbackSuccess) {callbackSuccess()}
    return;
  }

  // Android
  await Permission.getPermissionLocation(
    (status, permission) => {
      if (__DEV__) console.log("Error: Permission - ", permission, " | status: ", status);
      if (callbackError) {callbackError()}
    },
    (status, permission) => {
      if (__DEV__) console.log("Success: Permission - ", permission, " | status: ", status);
      if (callbackSuccess) {callbackSuccess()}
    }
  );
};

export const getWifiSSID = async (shopSSID, callbackError, callbackSuccess) => {

  // iOS
  if (Platform.OS === 'ios') {

      if (callbackSuccess) {
          callbackSuccess(shopSSID)
      }
      return

      /*
    await WifiManagerIOS2.getCurrentWifiSSID().then((ssid) => {
      if (__DEV__) console.log("SSID: ", ssid);
      if (!ssid || ssid.includes('unknown') || ssid.includes('Cannot')) {
        if (callbackError) {
          callbackError('unknown')
        }
        return;
      }
      if (callbackSuccess) {
        callbackSuccess(shopSSID)
      }
    },



    );
    return;
    */
  }

  // Android
  WifiManagerAndroid.getSSID((ssid) => {
    if (__DEV__) console.log("SSID: ", ssid);
    if (!ssid || ssid.includes('unknown') || ssid.includes('Cannot')) {
      if (callbackError) {
        callbackError('unknown')
      }
      return;
    }
    if (callbackSuccess) {
      callbackSuccess(ssid)
    }
  })
};

export const openSettings = () => {
  //  DeviceSettings.wifi();
};

export const wifiConnect = (ssid, password, cipherType, wifi, newSsid,callbackError, callbackSuccess) => {
  if (__DEV__) console.log("wifiConnect: ", `ssid: ${ssid} | password: ${password} | cipher: ${cipherType}`);

  // iOS
  if (Platform.OS === 'ios') {
    // const isWep = cipherType && cipherType === 'WEP';


    WifiManagerIOS2.connectToProtectedSSID(newSsid, '', false).then(
      () => {
        if (__DEV__) console.log("Connected successfully to", `${ssid}!`);
        if (callbackSuccess) {callbackSuccess()}

      },
      () => {
        WifiManagerIOS2.connectToProtectedSSID(ssid, password, false).then(
          () => {
            if (__DEV__) console.log("Connected successfully to", `${ssid}!`);
            if (callbackSuccess) {callbackSuccess()}

          },
          () => {
            if (callbackSuccess) {callbackSuccess()}
            if (__DEV__) console.log("Connection failed!");
          }
        );
      }
    );

    return;
  }

  const configPermissionErrorMessage = wifi && wifi.default_error_message ? wifi.default_error_message : ''
  const defaultErrorMessage = wifi && wifi.default_error_message ? wifi.default_error_message : ''
  const successMessage = wifi && wifi.success_message ? wifi.success_message : ''


  WifiSingularManager.connectWifi(
    ssid,
    password,
    (sta) => {
      /*STATUS_NETWORK_SUGGESTIONS_SUCCESS = 0;
      STATUS_NETWORK_SUGGESTIONS_ERROR_INTERNAL = 1;
      STATUS_NETWORK_SUGGESTIONS_ERROR_APP_DISALLOWED = 2;
      STATUS_NETWORK_SUGGESTIONS_ERROR_ADD_DUPLICATE = 3;
      STATUS_NETWORK_SUGGESTIONS_ERROR_ADD_EXCEEDS_MAX_PER_APP = 4;
      STATUS_NETWORK_SUGGESTIONS_ERROR_REMOVE_INVALID = 5;
      STATUS_NETWORK_SUGGESTIONS_ERROR_ADD_NOT_ALLOWED = 6;
     */
      const status = sta.toString()
      if (status === "0" && successMessage){
        DialogManager.singleAlert(successMessage);
      } else if (status === "2" ){
        DialogManager.singleAlert(configPermissionErrorMessage);
      } else if (status !== "0" && status !== "2" && defaultErrorMessage){
        DialogManager.singleAlert(defaultErrorMessage)
      }
    },
  )

  // Android OLD VERSION DONT WORD API 29
  /*  WifiManagerAndroid.findAndConnect(ssid, password, (found) => {
      if (!found) {
        if (__DEV__) console.log('Connection failed! - found: ', found);
        if (callbackError) {callbackError()}
        return;
      }

      if (__DEV__) console.log("Connected successfully to ", `${ssid}!`);
      if (callbackSuccess) {callbackSuccess()}
    });
  };*/
}

export const wifiDisconnect = (ssid) => {

  // iOS
  if (Platform.OS === 'ios') {
    /*WifiManagerIOS.removeSSID(ssid, (error)=> {
      if (__DEV__) console.log("removeSSID - Error:", error);
    });*/
    return;
  }

  // Android
  WifiManagerAndroid.disconnect();
};

export const wifiRemoveSsid = (ssid) => {
  WifiManagerAndroid.isRemoveWifiNetwork(ssid, (isRemoved) => {
    if (__DEV__) console.log("Forgetting the wifi device - " + ssid + " isRemoved " + isRemoved );
  });
}

export const wifiGetCurrentWifiSSID = () => {
  let result = null
  WifiManagerIOS2.getCurrentWifiSSID().then(ssid => {
    if (__DEV__) console.log("SSID2: ", ssid);
    result = ssid;
    },
    (e) => {
      if (__DEV__) console.log("Cannot get current SSID! 2", e);
    }
  );

  return result
}
