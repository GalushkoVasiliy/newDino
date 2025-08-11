import Types from "./Types";

const INITIAL_STATE = {
  dataModalAlerts: null,
  isGetCustomerModalAlerts: false,
  isPostCustomerModalAlerts: false,
  checkBoxTerms: false,
  showAlertHome: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_MODAL_ALERTS:
      return { ...state, ...INITIAL_STATE };

      /** MODAL_ALERTS **/
    case Types.GET_MODAL_ALERTS_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_MODAL_ALERTS_SUCCESS:
      return { ...state, dataModalAlerts: action.payload, showAlertHome:true };


    /** UPDATE STATE **/
    case Types.SET_MODAL_ALERTS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
