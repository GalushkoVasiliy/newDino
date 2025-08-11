import Types from './Types';

const INITIAL_STATE = {
  deliveryZones: [],
  shops: [],
  shop: null,
  shopSelected: 0,
  postalCode: '',
  idIslandSelect: '',
  matched: false,
  error: null,
  isLoading: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_POSTAL_CODE:
      return { ...state, ...INITIAL_STATE };

    /** DELIVERY ZONE **/
    case Types.FORM_VALIDATION_SHOP_FAILED:
    case Types.GET_DELIVERY_ZONE_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_DELIVERY_ZONE_START:
      return { ...state, error: null };

    case Types.GET_DELIVERY_ZONE_SUCCESS:
      return {
        ...state,
        matched:       action.payload.matched,
        deliveryZones: action.payload.delivery_zones,
        shops:         action.payload.shops
      };

    /** UPDATE STATE **/
    case Types.SET_POSTAL_CODE_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_POSTAL_CODE:
      return { ...state, isLoading: action.payload };

    default:
      return state;
  }
}
