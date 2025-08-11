import Types from "./Types";

const INITIAL_STATE = {
  dataPopupLogin: []
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** UPDATE STATE **/
    case Types.SET_POPUP_LOGIN_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
};
