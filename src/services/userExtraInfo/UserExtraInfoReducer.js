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
      console.log('=== REDUCER GET_CUSTOMER_EXTRA_INFO_SUCCESS ===');
      console.log('action.payload:', action.payload);
      console.log('accept_politics from payload:', action.payload.accept_politics);
      console.log('accept_analysis from payload:', action.payload.accept_analysis);
      console.log('accept_location from payload:', action.payload.accept_location);
      console.log('accept_wifi from payload:', action.payload.accept_wifi);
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
      return { ...state };

    case Types.PUT_CUSTOMER_EXTRA_INFO_SUCCESS:
      console.log('=== REDUCER PUT_CUSTOMER_EXTRA_INFO_SUCCESS ===');
      console.log('action.payload:', action.payload);
      console.log('acceptPolitics in payload:', action.payload.acceptPolitics);
      console.log('Previous state acceptPolitics:', state.acceptPolitics);
      
      // Обновляем состояние с данными из action.payload
      const newState = {
        ...state,
        acceptAnalysis: action.payload.acceptAnalysis !== undefined ? action.payload.acceptAnalysis : state.acceptAnalysis,
        acceptLocation: action.payload.acceptLocation !== undefined ? action.payload.acceptLocation : state.acceptLocation,
        acceptPolitics: action.payload.acceptPolitics !== undefined ? action.payload.acceptPolitics : state.acceptPolitics,
        acceptWifi: action.payload.acceptWifi !== undefined ? action.payload.acceptWifi : state.acceptWifi,
        newsletters: action.payload.newsletters !== undefined ? action.payload.newsletters : state.newsletters,
        notifications: action.payload.notifications !== undefined ? action.payload.notifications : state.notifications,
        offers: action.payload.offers !== undefined ? action.payload.offers : state.offers,
        onlyDigitalTicket: action.payload.onlyDigitalTicket !== undefined ? action.payload.onlyDigitalTicket : state.onlyDigitalTicket,
        sendDinoTurnPush: action.payload.sendDinoTurnPush !== undefined ? action.payload.sendDinoTurnPush : state.sendDinoTurnPush,
        defaultPickupShop: action.payload.defaultPickupShop !== undefined ? action.payload.defaultPickupShop : state.defaultPickupShop,
        criteriaValue: action.payload.criteriaValue !== undefined ? action.payload.criteriaValue : state.criteriaValue,
        x360StoreCode: action.payload.x360StoreCode !== undefined ? action.payload.x360StoreCode : state.x360StoreCode,
        sopladeraRealPostcode: action.payload.sopladeraRealPostcode !== undefined ? action.payload.sopladeraRealPostcode : state.sopladeraRealPostcode,
        buyingForPostcode: action.payload.buyingForPostcode !== undefined ? action.payload.buyingForPostcode : state.buyingForPostcode,
        dni: action.payload.dni !== undefined ? action.payload.dni : state.dni,
        phone: action.payload.phone !== undefined ? action.payload.phone : state.phone,
        idIslandSelect: action.payload.idIslandSelect !== undefined ? action.payload.idIslandSelect : state.idIslandSelect,
      };
      
      console.log('New state acceptPolitics:', newState.acceptPolitics);
      return newState;

    /** UPDATE STATE **/
    case Types.SET_LOADING_EXTRA_INFO:
      return { ...state, isLoading: action.payload };

    case Types.SET_USER_EXTRA_INFO_STATE:
      console.log('=== REDUCER SET_USER_EXTRA_INFO_STATE ===');
      console.log('action.payload:', action.payload);
      console.log('Previous state:', state);
      const updatedState = { ...state, [action.payload.prop]: action.payload.value };
      console.log('Updated state:', updatedState);
      return updatedState;

    default:
      return state;
  }
};
