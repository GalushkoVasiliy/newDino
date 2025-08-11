import {AppState, DeviceEventEmitter, Platform} from 'react-native';
import moment from 'moment';

// Actions
import {getDinoTurnEnabled, getX360Enable} from '../../modules/shopHome/managers/ShopHomeManager';
import {apiPutCustomerExtraInfo, setUserExtraInfoState} from '../userExtraInfo/UserExtraInfoActions';
import {getShopByOfflineStoreCode} from 'modules/shop/ShopActions';
import {setCurrentShop} from 'modules/shopHome/ShopHomeActions';

// Resources
import {BeaconConfig, region1, sectionShop} from './Types';
import Types from './Types';
import Routing from 'Routing';

// Services
import {notificationType} from 'services/notifications/NotificationTypes';
import {sendLocalNotificationBeaconDiscovered} from 'services/notifications/NotificationActions';

// Utils
import Utils from 'utils/Utils';


/** ACTIONS **/
export const clearDataBeacons = () => ({
  type: Types.CLEAR_DATA_BEACONS,
});

export const setBeaconsDataProps = ({ prop, value }) => ({
  type: Types.SET_BEACONS_DATA_PROPS,
  payload: { prop, value }
});

/** Export Methods **/
export const beaconScan = (beacons) => async(dispatch, getState) => {
  /*
  // TODO BEACONS
  const { cashNotification, sectionNotification, welcomeNotification } = getState().BeaconsReducer;
  const { range } = getState().AppReducer.beaconsData;
  const { beaconSections } = getState().AppReducer;

  beacons.map((beacon) => {
    if (beacon.rssi !== 0) {
      const distance = Math.pow(10, ((BeaconConfig.MEASURED_POWER) - (beacon.rssi))/(10 * BeaconConfig.N));

      /!** Welcome **!/
      if(beaconSections.welcome.includes(beacon.minor) && distance < range && !welcomeNotification){
        dispatch(beaconIsEnable(sectionShop.WELCOME, beacon));
      }

      /!** Checkout **!/
      if(beaconSections.checkout.includes(beacon.minor) && distance < range && !cashNotification){
        dispatch(beaconIsEnable(sectionShop.CHECKOUT, beacon));
      }

      /!** Section **!/
      if(beaconSections.section.includes(beacon.minor) && distance < range  && !sectionNotification ){
        dispatch(beaconIsEnable(sectionShop.SECTION, beacon));
      }
    }
  });*/
};

export const calculateDiffTimeUserLocalizated = () => async(dispatch, getState) => {
  const { dateEndUserLocalizated } = getState().BeaconsReducer;
  let now      = moment(Utils.getCurrentDatetime()).format("DD/MM/YYYY HH:mm:ss");
  let timeLeft = moment(dateEndUserLocalizated,"DD/MM/YYYY HH:mm:ss").diff(moment(now,"DD/MM/YYYY HH:mm:ss"));

  if (timeLeft <= 0) {
    dispatch(clearDataBeacons());
  } else {
    setTimeout(() => dispatch(clearDataBeacons()), timeLeft);
  }
};

export const startRangingBeacons = async () => {
  /*
  // TODO BEACONS
  if(Platform.OS === 'ios'){

    const { init, configure } = Kontakt;
    // Initialization, configuration and adding of beacon regions
    init('MY_KONTAKTIO_API_KEY')
      .then(() => configure({
        dropEmptyRanges: true,    // don't trigger beacon events in case beacon array is empty
        invalidationAge: 5000,   // time to forget lost beacon
        // connectNearbyBeacons: false,   // true not working yet
      }))
      .then(() => requestAlwaysAuthorization())
      .then(() => {if (__DEV__) console.log('Successfully initialized beacon ranging, monitoring and scanning')})
      .catch(error => console.log('error', error));

    Kontakt.startRangingBeaconsInRegion(region1)
      .then(() => {if (__DEV__) console.log('started ranging')})
      .catch((error) => {if (__DEV__) console.log('[startRanging]', error)});
  }else {
    const {IBEACON, setBeaconRegions} = Kontakt;

    await Kontakt.connect(
      'MY_KONTAKTIO_API_KEY',
      [IBEACON],
    )
      .then(() => setBeaconRegions([region1]))
      .catch(error => {if (__DEV__) console.log('error', error)});


    Kontakt.startScanning()
      .then(() => {if (__DEV__) console.log('started scanning')})
      .catch((error) => {if (__DEV__) console.log('[startScanning]', error)});
  }*/
};

export const stopRangingBeacons = ()  => {
  /*
  // TODO BEACONS
  if(Platform.OS === 'ios'){
    Kontakt.stopRangingBeaconsInAllRegions()
      .then( () =>  {if (__DEV__) console.log('stop ranging')} )
      .catch(error => {if (__DEV__) console.log('[stopRanging]', error)} );
  }else {
    Kontakt.stopScanning()
      .then(() => {if (__DEV__) console.log('stop scanning')})
      .catch(error => {if (__DEV__) console.log('[stopScanning]', error)});
  }
  */
};

export const userLocalized = () => async(dispatch, getState) => {
  const { userIsLocalized } = getState().BeaconsReducer;
  const { localized_time } = getState().AppReducer.beaconsData;
  if (userIsLocalized){
    return
  }

  let dateEndUserLocalized = moment(Utils.getCurrentDatetime()).add(localized_time, 'ms').format("DD/MM/YYYY HH:mm:ss");
  dispatch(setBeaconsDataProps({ prop: 'userIsLocalized', value: true  }));
  dispatch(setBeaconsDataProps({ prop: 'dateEndUserLocalizated', value: dateEndUserLocalized  }));

  setTimeout(() => dispatch(clearDataBeacons()), localized_time);
};

export const set360StoreCode = (major) => async(dispatch, getState) => {
  const { x360StoreCode } = getState().UserExtraInfoReducer;
  const { accessToken } = getState().UserReducer;

  if (major !== x360StoreCode){
    dispatch(setUserExtraInfoState({ 'prop' : 'x360StoreCode', 'value': major }));
    dispatch(setCurrentShop(getShopByOfflineStoreCode( String(major), getState().ShopReducer.data)));
    if(accessToken && accessToken.length > 0){
      dispatch(apiPutCustomerExtraInfo({'x360StoreCode': major, hideAlert: true}));
    }
  }
};

/** Private methods **/

const beaconIsEnable = (code, beacon) => async(dispatch, getState) => {
  const { data } = getState().ShopReducer;
  const shop = getShopByOfflineStoreCode(beacon.major.toString(), data);

  if(getX360Enable(shop)){
    if (code !== sectionShop.SECTION || (code === sectionShop.SECTION && getDinoTurnEnabled(shop))) {
      dispatch(localPushNotification(code, beacon));
    }
    dispatch(userLocalized());
    dispatch(set360StoreCode(beacon.major));
  }

};

const localPushNotification = (code, beacon) => async(dispatch, getState) => {
  const { beaconsData } = getState().AppReducer;
  const { data } = getState().ShopReducer;
  let message = '';
  let link = '';

  if (code === sectionShop.WELCOME){
    message = beaconsData.welcome_message;
    link = Routing.shopHome;
    if (message.includes("%1")){
      const shopName = data.find((item) => {
        return beacon.major === parseInt(item.offline_store_code);
      });
      message = message.replace('%1', shopName.name);
    }
  } else if (code === sectionShop.CHECKOUT) {
    message = beaconsData.checkout_message;
    link = Routing.shopHome;
  } else if (code === sectionShop.SECTION) {
    message = beaconsData.department_message;
    link = Routing.dinoTurn;
  } else {
    return
  }

  const props = getState().AppReducer;
  const options = {
    foreground: AppState.currentState === 'active',
    message: message,
    data: {
      action_type: notificationType.APP_LINK,
      internal_link: link,
    },
    userInfo: {
      action_type: notificationType.APP_LINK,
      internal_link: link,
    }
  };

  sendLocalNotificationBeaconDiscovered(props, message, options);
  dispatch(setBeaconsDataProps({ prop: code, value: true  }))
};

const requestAlwaysAuthorization = () => {
  const { requestAlwaysAuthorization } = Kontakt;
  requestAlwaysAuthorization()
    .then(() => {if (__DEV__) console.log('requested always authorization')})
    .catch(error => {if (__DEV__) console.log('[requestAlwaysAuthorization]', error)});
};



