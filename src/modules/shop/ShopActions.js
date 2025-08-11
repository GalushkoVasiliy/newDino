import Types from './Types';

// Managers
import {
  filterAddressOrPostalCode,
  filterCity,
  filterLocation, getAllShopBlackFriday,
  getAllShopWithCanOrder
} from 'modules/shop/managers/ManagerShop';

// Services
import {getShop} from 'services/api/API';
import FormValidationManager from 'utils/managers/FormValidationManager';
import Analytics from 'services/analytics/Analytics';
import {getShopsX360} from '../shopHome/ShopHomeActions';
import Routing from "../../Routing";


export const apiGetShop = (props) => async(dispatch) => {
  dispatch({ type: Types.GET_SHOP_START });

  dispatch(setLoadingState(true));
  await dispatch(getShop(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetShop - Error: ', response);
      dispatch({ type: Types.GET_SHOP_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetShop - Success: ', response);
      dispatch({
        type: Types.GET_SHOP_SUCCESS,
        payload: response.shops
      });
    }
  ));
  dispatch(setLoadingState(false));
};

export const filterShop = (userPosition, shop360, isWithFilter) => async(dispatch, getState) => {

  const {
    data,
    shopCities,
    addressOrPostalCode,
    idCitySelect,
    idIslandSelect,
  } = getState().ShopReducer;
  const {storeCode} = getState().UserReducer;

  let resultFilter = data.splice();
  let isTheFilterApplied = false;

  if (shop360) {
    resultFilter = getShopsX360(data);
  }

  if (isWithFilter && idIslandSelect !== "" && idCitySelect === "") {
    resultFilter = filterCity(data, idIslandSelect);
    isTheFilterApplied = true;
  }

  if (isWithFilter && idCitySelect !== ""){
    resultFilter = filterLocation(data, shopCities, idCitySelect);
    isTheFilterApplied = true;
  }

  if (addressOrPostalCode.trim().length !== 0){
    resultFilter = filterAddressOrPostalCode(resultFilter, addressOrPostalCode.replace(/\s/g, ''));
    isTheFilterApplied = true;
  }

  if (userPosition && userPosition.latitude && userPosition.longitude) {
    resultFilter.sort( function (a, b) {

      const diffA = getDistanceFromLatLonInKm(userPosition.latitude, userPosition.longitude, a.latitude, a.longitude)
      const diffB = getDistanceFromLatLonInKm(userPosition.latitude, userPosition.longitude, b.latitude, b.longitude)

      if(diffA > diffB){
        return 1;
      } else if(diffA < diffB){
        return -1;
      } else {
        return 0; // same
      }

    })
  } else {
    resultFilter.sort((a, b) => a.id - b.id)
  }
  
  if (Routing.currentScene() === Routing.shopMapDetail || Routing.currentScene() === Routing.shopMap){
    await resultFilter.map((shop) => {
      Analytics.AnalyticsEventSearchStoreResults(shop.id, shop.name, shop.island_id);
    });
  }


  dispatch(setShopState({ prop: 'dataShopFilter', value: resultFilter }));
  dispatch(setShopState({ prop: 'isTheFilterApplied', value: isTheFilterApplied }));
  dispatch(setShopState({ prop: 'error', value: '' }));

};

export const getShopsBlackFriday = (data) => {
  return getAllShopBlackFriday(data);
};

export const getShopByOfflineStoreCode = (id, data) => {
  let shop = null;
  data.map( (item) => {
    if (item.offline_store_code === id) {
      shop = item;
    }
  });
  return shop;
};

export const getShopsWithCanOrder = (data) => {
  return getAllShopWithCanOrder(data);
};

export const setClearDataShop = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_CLEAR_DATA_SHOP,
    payload: value
  })
};

export const setClearFilterShop = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_CLEAR_FILTER_SHOP,
  })
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_SHOP,
    payload: value
  })
};

export const setShopState = ({ prop, value }) => ({
  type: Types.SET_SHOP_STATE,
  payload: { prop, value }
});


/** PRIVATE METHODS **/
export function getDistanceFromLatLonInKm(lat1,lon1,lat2,lon2) {
  let R = 6371; // Radius of the earth in km
  let dLat = deg2rad(lat2-lat1);  // deg2rad below
  let dLon = deg2rad(lon2-lon1);
  let a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  ;
  let c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  let d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI/180)
}
