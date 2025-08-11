import Types from '../Types';

const INITIAL_STATE  = {
  data: [],
  name: '',
  surname: '',
  address: '',
  city: '',
  postalCode: '',
  province: '',
  phone: '',
  error: '',
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_ADDRESS:
      return { ...INITIAL_STATE };

    case Types.CLEAR_DATA_ADDRESS_FORM:
      return { ...INITIAL_STATE, data: state.data  };

    /** ADDRESSES **/
    case Types.GET_ADDRESSES_FAILED:
      return { ...state };

    case Types.GET_ADDRESSES_SUCCESS:
      return { ...state, data: action.payload.addresses };

    /** UPDATE STATE **/
    case Types.SET_LOADING_ADDRESSES:
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}