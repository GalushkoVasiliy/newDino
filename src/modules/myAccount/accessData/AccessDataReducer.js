import Types from './Types';

const INITIAL_STATE = {
  checkBoxChangePassword: false,
  emailOriginal: '',
  email: '',
  error: null,
  errorPassword: null,
  isLoading: false,
  isLoadingPassword: false,
  name: '',
  password: '',
  passwordNew: '',
  phone: '',
  passwordNewRepeat: '',
  surname: '',
  phoneCode: 'ES',
  currentPhoneCode: 'ES',
  currentPhone: '',
  id: '',
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_ACCESS_DATA:
      return { ...INITIAL_STATE };

    /** CUSTOMER INFO **/
    case Types.GET_CUSTOMER_INFO_FAILED:
      return { ...state };

    case Types.GET_CUSTOMER_INFO_SUCCESS:
      return {
        ...state,
        name: action.payload.firstname,
        surname: action.payload.lastname,
        emailOriginal: action.payload.email,
        email: action.payload.email,
        phone: action.payload.phone,
        phoneCode: action.payload.phone_country || 'ES',
        currentPhoneCode: action.payload.phone_country || 'ES',
        currentPhone: action.payload.phone,
        id: action.payload.id,
      };

    case Types.PUT_CUSTOMER_INFO_FAILED:
      return { ...state, error: action.payload };

    case Types.PUT_CUSTOMER_PASSWORD_FAILED:
      return { ...state, errorPassword: action.payload };

    case Types.PUT_CUSTOMER_INFO_SUCCESS:
    case Types.PUT_CUSTOMER_PASSWORD_SUCCESS:
      return {
        ...state,
        error: null,
        errorPassword: null,
        password: '',
        passwordNew: '',
        passwordNewRepeat: '',
      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_ACCESS_DATA:
      return { ...state, isLoading: action.payload };

    case Types.SET_LOADING_PASSWORD_REQUEST:
      return { ...state, isLoadingPassword: action.payload };

    case Types.SET_ACCESS_DATA_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
