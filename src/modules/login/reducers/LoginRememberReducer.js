import Types from "../Types";

const INITIAL_STATE = {
  nameRememberLogin: '',
  codePhoneRememberLogin: '',
  phoneRememberLogin: '',
  usernameRememberLogin: '',
  passwordRememberLogin: ''
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_LOGIN_REMEMBER:
      return { ...state, ...INITIAL_STATE };

    case Types.SET_LOGIN_REMEMBER_STATE:
      return { ...state, [action.payload.prop]: action.payload.value}


    default:
      return state;
  }
};
