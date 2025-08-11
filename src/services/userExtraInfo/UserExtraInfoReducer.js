import Types from './Types';

const INITIAL_STATE = {
  acceptAnalysis: false,
  acceptLocation: false,
  acceptPolitics: false,
  acceptWifi: false,
  acceptAnniversary2020: false,
  anniversaryHistory: '',
  criteriaValue: '0',
  defaultPickupShop: '',
  hasUsedCoupons: false,
  newsletters: false,
  notifications: false,
  onlyDigitalTicket: false,
  offers: false,
  sendDinoTurnPush: false,
  qrId: '',
  walletId: '',
  x360StoreCode: '',
  error: '',
  sopladeraRealPostcode: '',
  isLoading: false,
  dni: '',
  phone: '',
  idIslandSelect: '',
  unreadAlerts: 0,
  offlineQrId: null,
};
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** EXTRA INFO **/
    case Types.CLEAR_DATA_EXTRA_INFO:
      return { ...INITIAL_STATE };

    case Types.GET_CUSTOMER_EXTRA_INFO_FAILED:
      return { ...state };

    case Types.GET_CUSTOMER_EXTRA_INFO_SUCCESS:
      return {
        ...state,
        acceptAnalysis: action.payload.accept_analysis,
        acceptLocation: action.payload.accept_location,
        acceptPolitics: action.payload.accept_politics,
        acceptWifi: action.payload.accept_wifi,
        criteriaValue: action.payload.product_replace,
        defaultPickupShop: action.payload.default_pickup_shop,
        hasUsedCoupons: action.payload.has_used_coupons,
        newsletters: action.payload.receive_newsletter === '1', // Converted to boolean
        notifications: action.payload.receive_notifications === '1', // Converted to boolean
        onlyDigitalTicket: action.payload.only_digital_ticket === '1', // Converted to boolean
        offers: action.payload.receive_offers === '1', // Converted to boolean
        sendDinoTurnPush: action.payload.send_dinoturn_push === '1', // Converted to boolean
        sopladeraRealPostcode: action.payload.sopladera_real_postcode
          ? action.payload.sopladera_real_postcode
          : state.sopladeraRealPostcode,
        qrId: action.payload.qr_id,
        walletId: action.payload.pkpass_id,
        x360StoreCode: action.payload.x360_store_code,
        acceptAnniversary2020: action.payload.accept_anniversary2020,
        acceptBeacons: action.payload.accept_beacons,
        acceptThirdParty: action.payload.accept_third_party,
        anniversaryHistory: action.payload.anniversary_history,
        idIslandSelect:
          action.payload.customer_island !== null
            ? action.payload.customer_island.toString()
            : '',
        phone:
          action.payload.customer_telephone !== null
            ? action.payload.customer_telephone
            : '',
        dni: action.payload.dni !== null ? action.payload.dni : '',
        unreadAlerts: action.payload.unread_alerts,
        offlineQrId: action.payload.offline_qr_id,
      };

    case Types.PUT_CUSTOMER_EXTRA_INFO_FAILED:
    case Types.PUT_CUSTOMER_EXTRA_INFO_SUCCESS:
      return { ...state };

    /** UPDATE STATE **/
    case Types.SET_LOADING_EXTRA_INFO:
      return { ...state, isLoading: action.payload };

    case Types.SET_USER_EXTRA_INFO_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
