import * as Types from './Types';

const INITIAL_STATE = {
  address: '',
  address2: '',
  city: '',
  dni: '',
  email: '',
  isNew: '',
  name: '',
  phone: '',
  postalCode: '',
  province: '',
  error: null,
  isLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DATA_REQUEST_INVOICE:
      return { ...state, ...INITIAL_STATE };

    /** REQUEST INVOICE **/
    case Types.REQUEST_INVOICE_FAILED:
      return { ...state, error: action.payload };

    case Types.REQUEST_INVOICE_SUCCESS:
      const { message } = action.payload;
      return {
        ...state,
        message: message ? message : '',
      };

    case Types.REQUEST_INVOICE_DNI_SUCCESS:
      const {
        street,
        city,
        nif,
        email,
        is_new,
        phone,
        postcode,
        province,
        name,
      } = action.payload.invoice_form;
      return {
        ...state,
        address: street ? street : '',
        //address2: number ? number : "",
        city: city ? city : '',
        dni: nif ? nif : state.dni,
        email: email ? email : '',
        isNew: is_new,
        name: name ? name : '',
        phone: phone ? phone : '',
        postalCode: postcode ? postcode : '',
        province: province ? province : '',
      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_REQUEST_INVOICE:
      return { ...state, isLoading: action.payload };

    case Types.SET_STATE_REQUEST_INVOICE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
