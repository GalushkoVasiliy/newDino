export default class Types {
  /** BEACONS DATA **/
  static CLEAR_DATA_BEACONS     = 'CLEAR_DATA_BEACONS';
  static SET_BEACONS_DATA_PROPS = 'SET_BEACONS_DATA_PROPS';

}

export const BeaconConfig = Object.freeze({
  MEASURED_POWER: -55,
  N: 3.5,
});
//https://iotandelectronics.wordpress.com/2016/10/07/how-to-calculate-distance-from-the-rssi-value-of-the-ble-beacon/

export const region1 = Object.freeze({
  identifier: 'Test beacons 1',
  uuid: 'E2C56DB5-DFFB-48D2-B060-D0F5A71096E0',
});

export const sectionShop = Object.freeze({
  WELCOME: 'welcomeNotification',
  CHECKOUT: 'cashNotification',
  SECTION: 'sectionNotification',
});