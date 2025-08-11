import Types from "../Types";

const INITIAL_STATE = {
  name: '',
  surname: '',
  email: '',
  phone: '',
  birthDate: '',
  password: '',
  address: '',
  city: '',
  postalCode: '',
  province: '',
  phoneCode: 'ES',
  checkBoxAnalysis: false,
  checkBoxNews: false,
  checkBoxTerms: false,
  error: null,
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_REGISTER:
      return { ...state, ...INITIAL_STATE };


    /** REGISTER **/
    case Types.REGISTER_FAILED:
      return { ...state, error: action.payload };

    case Types.REGISTER_START:
      return { ...state, error: null };

    case Types.REGISTER_SUCCESS:
      return { ...state };


    /** UPDATE STATE **/
    case Types.SET_LOADING_REGISTER:
      return { ...state, isLoading: action.payload };

    case Types.SET_REGISTER_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
