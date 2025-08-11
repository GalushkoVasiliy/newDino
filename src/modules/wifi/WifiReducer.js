import Types from "./WifiTypes";

const INITIAL_STATE = {
  isLoadingWifi: false,
  url: ''
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA WIFI **/
    case Types.CLEAR_DATA_WIFI:
      return { ...INITIAL_STATE };

    /** GET HOMES **/
    case Types.GET_WIFI_URL_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_WIFI_URL_SUCCESS:
      return {
        ...state,
        url: action.payload && action.payload.url ? action.payload.url : ''
      };

    /** UPDATE STATE **/
    case Types.SET_DATA_WIFI:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}
