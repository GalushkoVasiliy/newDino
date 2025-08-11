import Types from "./Types";

const INITIAL_STATE = {
  isLoadingGetSecurityInfo: false,
  isLoadingGetCustomerSecurity: false,
  isLoadingPutCustomerSecurity: false,
  dataInfoSecurity: null,
  fingerPrintActive: false,
  rememberActiveSession: false,
  twoStepVerification: false,
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_SECURITY_DATA:
      return { ...INITIAL_STATE };

    /** GET CUSTOMER SECURITY SUCCESS **/
    case Types.GET_CUSTOMER_SECURITY_SUCCESS:
      return { ...state,
        //fingerPrintActive: action.payload.finger_print_active || false,
        //rememberActiveSession: action.payload.remember_active_session || false,
        twoStepVerification: action.payload.two_step_verification || false,
      };

    /** GET CUSTOMER SECURITY SUCCESS **/
    case Types.GET_SECURITY_INFO_SUCCESS:
      return { ...state, dataInfoSecurity: action.payload.security_config
      };


    /** SET SECURITY STATE **/
    case Types.SET_SECURITY_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}


