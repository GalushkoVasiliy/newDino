import Types from '../Types';

const INITIAL_STATE  = {
  addressId: '',
  countryId: '',
  name: '',
  surname: '',
  address: '',
  city: '',
  postalCode: '',
  provinceValue: '',
  provinceLabel: '',
  phone: '',
  floor: '',
  door: '',
  number: '',
  isDefaultBilling: false,
  isDefaultShipping: false,
  error: null,
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_ADDRESS:
      return { ...INITIAL_STATE };

    case Types.CLEAR_DATA_ADDRESS_FORM:
      return { ...INITIAL_STATE };

    /** ADDRESS **/
    case Types.POST_ADDRESS_FAILED:
    case Types.PUT_ADDRESS_FAILED:
      return { ...state, error: action.payload };

    case Types.POST_ADDRESS_SUCCESS:
    case Types.PUT_ADDRESS_SUCCESS:
      return { ...state, error: null };


    /** UPDATE STATE **/
    case Types.SET_ADDRESS_DATA_ITEM:
      return {
        ...state,
        addressId:         action.payload.address_id,
        countryId:         action.payload.country_id,
        name:              action.payload.firstname,
        surname:           action.payload.lastname,
        address:           action.payload.street,
        city:              action.payload.city,
        postalCode:        action.payload.postcode,
        provinceLabel:     action.payload.region_label,
        provinceValue:     action.payload.region,
        phone:             action.payload.telephone,
        number:            action.payload.number,
        floor:             action.payload.floor,
        door:              action.payload.door,
        isDefaultBilling:  action.payload.is_default_billing,
        isDefaultShipping: action.payload.is_default_shipping
      };

    case Types.SET_LOADING_NEW_ADDRESS:
      return { ...state, isLoading: action.payload };

    case Types.SET_NEW_ADDRESS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
}
