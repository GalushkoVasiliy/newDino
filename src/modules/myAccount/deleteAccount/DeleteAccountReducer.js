import Types from './Types';

const INITIAL_STATE = {
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DELETE_ACCOUNT_DATA:
      return { ...INITIAL_STATE };

    /** CUSTOMER INFO **/
    case Types.GET_DELETE_ACCOUNT_SUCCESS:
      return { ...state };

    case Types.GET_DELETE_ACCOUNT_FAILED:
      return {
        ...state,
      };

    /** UPDATE STATE **/
    case Types.SET_DELETE_ACCOUNT_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
