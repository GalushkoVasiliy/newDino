import {Platform} from 'react-native';
import RNFetchBlob from 'rn-fetch-blob'
import Wallet from 'react-native-wallet';
import * as Types from './Types';

// Managers
import * as Manager from './managers/ShopHomeManager';

// Resources
import {strings} from 'resources/locales/i18n';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {getWifiNewSsid} from './managers/ShopHomeManager';

const android = RNFetchBlob.android;

export const setCurrentShop = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_SHOP,
    payload: value
  })
};

export const downloadWallet = (url, header) => async(dispatch) => {
  let pathFile = '';
  const options = { fileCache: true, appendExt : 'pkpass'};

  await RNFetchBlob
    .config(options)
    .fetch('GET', url, header)
    .then((res) => {
      if (__DEV__) console.log('The file saved to: ', res);
      if (__DEV__) console.log('The file path is: ', res.data);
      pathFile = res.data;
    })
    .catch((error) => {
      if(__DEV__) console.log("Error dowloading wallet: ", error);
    });

  // Android
  if (Platform.OS === 'android') {
    // android.actionViewIntent(pathFile, 'application/vnd.apple.pkpass');
    android.actionViewIntent(pathFile);
  }

  // iOS
  if (Platform.OS === 'ios') {
    let result = await Wallet.showAddPassControllerFromFile(pathFile)
      .then(function (response) {
        return response;
      })
      .catch(function (error) {
        if (__DEV__) console.log("_addWallet error ", error);
        return false;
      });

    if (result) {
      DialogManager.singleAlert(strings('shopHome.addCorrectly'));
    }
  }
};

export const getHasAffluenceInfo = (data) => {
  return Manager.getHasAffluenceInfo(data);
};

export const getCodeQr = (imagesBaseHost, imagesPaths, qrPaths, qrId) => {
  return `${imagesBaseHost}${imagesPaths}/${qrPaths}/${qrId}`;
};

export const getShopDigitalTicketEnabled = (data) => {
  return Manager.getDigitalTicketEnabled(data);
};

export const getShopDinoTurnEnabled = (data) => {
  return Manager.getDinoTurnEnabled(data);
};

export const getShopDinoTurnThreshold = (data) => {
  return Manager.getDinoTurnThreshold(data);
};

export const getShopName = (data) => {
  return Manager.getName(data);
};

export const getShopWifi = (data) => {
  return Manager.getWifi(data);
};

export const getShopWifiCipherType = (data) => {
  return Manager.getWifiCipherType(data);
};

export const getShopWifiPassword = (data) => {
  return Manager.getWifiPassword(data);
};

export const getShopWifiSSID = (data) => {
  return Manager.getWifiSSID(data);
};

export const getWifiNewSSID = (data) => {
  return Manager.getWifiNewSSID(data);
};

export const getShopWifiEnabled = (data) => {
  return Manager.getWifiEnabled(data);
};

export const getShopsX360 = (data) => {
  return Manager.getShopX360(data);
};

export const getShopFastPass = (data) => {
  return Manager.getShopFastPass(data);
};

export const getWallet = (imagesBaseHost, imagesPaths, walletPaths, wallet) => {
  return `${imagesBaseHost}${imagesPaths}/${walletPaths}/${wallet}`;
};

