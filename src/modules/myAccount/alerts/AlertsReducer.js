import Types from './Types';

const INITIAL_STATE = {
  alertsData: [],
  isLoadingGetAlerts: false,
  isLoadingPutAlertsRead: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_COUPONS:
      return {...INITIAL_STATE};

    /** GET ALERTS **/
    case Types.GET_ALERTS_SUCCESS:
      return {...state, alertsData: action.payload.items};

    /** UPDATE STATE **/
    case Types.SET_ALERTS_STATE:
      return {...state, [action.payload.prop]: action.payload.value};

    default:
      return state;
  }
};
