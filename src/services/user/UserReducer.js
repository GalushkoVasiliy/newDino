import Types from './Types';

const INITIAL_STATE = {
  accessToken: '',
  name: '',
  surname: '',
  email: '',
  matched: false,
  phone: '',
  birthDate: '',
  password: '',
  address: '',
  city: '',
  postalCode: '',
  province: '',
  shopCodeId: '',
  oldStoreCode: '',
  storeCode: 'c9494',
  storeCodeId: '',
  storeDescription: '',
  removeStoreCode: false,
  checkBoxRemember: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** USER_ACCESS TOKEN **/
    case Types.SET_USER_ACCESS_TOKEN:
      return {
        ...state,
        accessToken: action.payload.accessToken,
      };

    /** USER DATA **/
    case Types.SET_USER_DATA:
      return {
        ...state,
        name: action.payload.props.name,
        surname: action.payload.props.surname,
        email: action.payload.props.email,
        phone: action.payload.props.phone,
        birthDate: action.payload.props.birthDate,
        address: action.payload.props.address,
        city: action.payload.props.city,
        postalCode: action.payload.props.postalCode,
        province: action.payload.props.province,
      };

    case Types.SET_USER_DATA_PROPS:
      return { ...state, [action.payload.prop]: action.payload.value };

    /** USER LOGOUT **/
    case Types.SET_USER_LOGOUT:
      return {
        ...INITIAL_STATE,
        postalCode: state.postalCode,
        shopCodeId: state.shopCodeId,
        storeCode: state.storeCode,
        storeCodeId: state.storeCodeId,
        storeDescription: state.storeDescription,
        matched: state.matched,
        removeStoreCode: state.removeStoreCode,
      };

    /** USER STORE CODE **/
    case Types.SET_USER_STORE_CODE:
      return {
        ...state,
        oldStoreCode: state.storeCode(),
        storeCode: action.payload.storeCode,
      };

    default:
      return state;
  }
};
