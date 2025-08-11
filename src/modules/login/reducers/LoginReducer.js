import Types from "../Types";

const INITIAL_STATE = {
  username: '',
  phone: '',
  password: '',
  accessToken: '',
  phoneCode: 'ES',
  role: null,
  error: null,
  isLoading: false,
  isLoadingPostLoginSms: false,
  isLoginPostResendEmail: false,
  dataLoginCheck: null,
  checkBoxRemember: false,

};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_LOGIN:
      return { ...state, ...INITIAL_STATE };


    /** LOGIN **/
    case Types.LOGIN_FAILED:
      return { ...state, error: action.payload };

    case Types.LOGIN_START:
      return { ...state, error: null };

    case Types.LOGIN_SUCCESS:
      return { ...state };

    case Types.LOGIN_SUCCESS_CHECK:
      return { ...state, dataLoginCheck: action.payload};

    /** UPDATE STATE **/
    case Types.SET_LOADING_LOGIN:
      return { ...state, isLoading: action.payload };

    case Types.SET_LOGIN_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    /** USER ROLE **/
    case Types.USER_ROLE_FAILED:
    case Types.USER_ROLE_START:
    case Types.USER_ROLE_SUCCESS:
      return { ...state };


    default:
      return state;
  }
};
