import Types from './Types';

const INITIAL_STATE = {
  anniversaryRascaCode: "",
  isLoadingPostAnniversaryRasca: false,
  error: [],
  errorRasca: []
};

export default (state = INITIAL_STATE, action) => {


  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_ANNIVERSARY:
      return { ...INITIAL_STATE };

    case Types.CLEAR_DATA_FORM_ANNIVERSARY:
      return { ...state, error: [] };

    /** UPDATE STATE **/
    case Types.SET_ANNIVERSARY_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
