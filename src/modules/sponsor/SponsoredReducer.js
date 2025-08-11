import Types from './Types';

const INITIAL_STATE = {
  checkBoxTerms: false,
  error: "",
  email: "",
  message: "",
  name: "",
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    case Types.SET_LOADING_SPONSORED:
      return { ...state, isLoading: action.payload };

    case Types.CLEAR_DATA_SPONSORED:
      return { ...INITIAL_STATE };

    case Types.SET_SPONSORED_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
}