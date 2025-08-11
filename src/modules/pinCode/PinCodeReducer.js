import Types from './Types';

const INITIAL_STATE = {
  pincode:'',
  dataResend: [],
  isLoadingPostCustomerCodeResend:false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_PIN_CODE:
      return { ...INITIAL_STATE };

    /** UPDATE STATE **/
    case Types.POST_CODE_RESEND_SUCCESS:
      return { ...state, dataResend: action.payload} ;


    /** UPDATE STATE **/
    case Types.SET_DATA_PIN_CODE:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
};
