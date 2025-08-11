import Types from './Types';
import {strings} from '../../resources/locales/i18n';

const INITIAL_STATE = {
  addressOrPostalCode: "",
  data: [],
  dataShopFilter: [],
  error: "",
  idCitySelect: '',
  idIslandSelect: '',
  isLoading: false,
  shopCities: [{value: '', label: strings("shop.selectALocation")}],
  isTheFilterApplied: false,
  shopSelect: null
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** GET SHOP **/
    case Types.GET_SHOP_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_SHOP_START:
      return { ...state, error: '' };

    case Types.GET_SHOP_SUCCESS:
      return {
        ...state,
        data: action.payload
      };

    /** UPDATE STATE **/
    case Types.SET_CLEAR_DATA_SHOP:
      return {
        ...state,
        data: [],
        dataShopFilter: [],
        shopCities: [{value: '', label: strings("shop.selectALocation")}],
        idCitySelect: '',
        idIslandSelect: '',
        addressOrPostalCode: ''
      };

    case Types.SET_CLEAR_FILTER_SHOP:
      return { ...state,  idCitySelect: '', idIslandSelect: '', addressOrPostalCode: '' };

    case Types.SET_LOADING_SHOP:
      return { ...state, isLoading: action.payload };

    case Types.SET_SHOP_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
}
