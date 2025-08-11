import Types from "./Types";
import {strings} from '../../resources/locales/i18n';

const INITIAL_STATE = {
  dataBlackFridayCities: [{value: '', label: strings("shop.selectALocation")}],
  dataBlackFridayIslands: [{value: '', label: strings("job.selectAnIsland"), cities:[] }],
  dataBlackFridayShop: [],
  dataBlackFridayShopFilter: [],
  error: [],
  idCitySelect: '',
  idIslandSelect: '',
  isLoadingBlackFridayIslands: false,
  isLoadingBlackFridayShop: false,
  shopSelect: {}
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_BLACK_FRIDAY:
      return { ...INITIAL_STATE };

    case Types.BLACK_FRIDAY_ISLANDS_SUCCESS:
      const shopIslands = [{value: '', label: strings("job.selectAnIsland"), cities:[] }];

      action.payload.shop_islands.map((item) => {
        shopIslands.push({
          value: item.id,
          label: item.label,
          cities: item.cities.map((city, index) => {
            return (
              {
                value: index,
                label: city,
              }
            )
          })
        })
      });
      return { ...state, dataBlackFridayIslands: shopIslands };

    case Types.BLACK_FRIDAY_SHOP_SUCCESS:
      return { ...state, dataBlackFridayShop: action.payload.shops };


    /** UPDATE STATE **/
    case Types.SET_BLACK_FRIDAY_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
