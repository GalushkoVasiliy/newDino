import Types from './Types';

const INITIAL_STATE = {
  validPostcode: false,
  isActiveAlert: false,
  isLoadingSopladera: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** SOPALDERA **/
    case Types.GET_SOPALDERA_CHECK_FAILED:
      return { ...state, validPostcode: false };

    case Types.GET_SOPALDERA_CHECK_SUCCESS:
      return { ...state, validPostcode: action.payload.valid_postcode };

    case Types.SET_SOPLADERA_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
}
