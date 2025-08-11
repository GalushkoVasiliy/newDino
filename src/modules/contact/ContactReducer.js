import Types from "./Types";

const INITIAL_STATE = {
  name: '',
  surname: '',
  email: '',
  phone: '',
  message: '',
  option: '',
  option2: '',
  messageSent: false,
  checkBoxTerms: false,
  error: null,
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_CONTACT:
      return { ...state, ...INITIAL_STATE };


      /** CONTACT **/
    case Types.POST_CONTACT_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_CONTACT_SUCCESS:
      return { ...state, ...INITIAL_STATE };


    /** UPDATE STATE **/
    case Types.SET_CONTACT_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_CONTACT:
      return { ...state, isLoading: action.payload };


    default:
      return state;
  }
};
