// Actions
import {getBlackFridayIslands, getBlackFridayShop} from '../../services/api/API';
import { apiGetGlobalConfig, setAppState } from '../../services/app/AppActions';
import {
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
} from '../../services/userExtraInfo/UserExtraInfoActions';
import {apiPostDeliveryZone} from '../postalCode/PostalCodeActions';
import {apiCartModifications} from '../../services/cartModifications/CartModificationsActions';
import {setUserDataProps} from '../../services/user/UserAction';

// Resources
import DialogManager from '../../utils/managers/DialogManager';
import {strings} from '../../resources/locales/i18n';
import {ShopManager} from '../shop/managers/ManagerShop';
import {exitOfSopladera} from '../../services/sopladera/SopladeraAction';
import Types from './Types';
import FormValidationManager from '../../utils/managers/FormValidationManager';
import Routing from '../../Routing';
import { clearDataHome, setHomeDataState } from '../home/HomeActions';
import { clearDataCart } from '../cart/CartActions';


export const apiGetBlackFridayIslands = () => async (dispatch) => {

  dispatch(setBlackFridayState({prop: 'isLoadingBlackFridayIslands', value: true}));

  await dispatch(getBlackFridayIslands(
    (tag, response) => {
      if (__DEV__) console.log('apiGetBlackFridayIslands - Error: ', response);
      dispatch({ type: Types.BLACK_FRIDAY_ISLANDS_FAILED });

    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetBlackFridayIslands - Success: ', response);
      dispatch({ type: Types.BLACK_FRIDAY_ISLANDS_SUCCESS, payload: response });
    }
  ));

  dispatch(setBlackFridayState({prop: 'isLoadingBlackFridayIslands', value: false}));
};

export const apiGetBlackFridayShop = () => async (dispatch) => {

  dispatch(setBlackFridayState({prop: 'isLoadingBlackFridayShop', value: true}));

  await dispatch(getBlackFridayShop(
    (tag, response) => {
      if (__DEV__) console.log('getBlackFridayShop - Error: ', response);
      dispatch({ type: Types.BLACK_FRIDAY_SHOP_FAILED });

    },
    (tag, response) => {
      if (__DEV__) console.log('getBlackFridayShop - Success: ', response);
      dispatch({ type: Types.BLACK_FRIDAY_SHOP_SUCCESS, payload: response });

    }
  ));

  dispatch(setBlackFridayState({prop: 'isLoadingBlackFridayShop', value: false}));
};



export const validateFormBlackFriday = () => async (dispatch, getState) => {
  const { dataBlackFridayIslands, dataBlackFridayShop, idCitySelect, idIslandSelect } = getState().BlackFridayReducer;
  const error = await FormValidationManager.formBlackFriday({idCitySelect, idIslandSelect});

  dispatch(setBlackFridayState({prop: 'error', value: error}));
  if (error) {
    return;
  }

  let shopIslands;
  let shopCitiesName = "";

  if(idIslandSelect !== ""){
    await dataBlackFridayIslands.find((item)=> {
      if (item.value === idIslandSelect ) {
        shopIslands = item
      }
    });
  }

  if(idCitySelect !== "") {
    await shopIslands.cities.find((item) => {

      if (item.value === (idCitySelect - 1)) {
        shopCitiesName = item.label
      }
    });
  }

  let dataShopFilter = []

  dataBlackFridayShop.map((shop) => {
    if (shopCitiesName === shop.city) {
      dataShopFilter.push(shop)
    }
  });

  dispatch(setBlackFridayState({prop: 'dataBlackFridayShopFilter', value: dataShopFilter}));
  Routing.route(Routing.blackFridayListShop)
};

export const checkBlackFriday = () => async (dispatch, getState) => {
  const { blackFridayStore, blackFridayEnterMsg } = getState().AppReducer;

  if (!blackFridayStore){
    return DialogManager.singleAlertTwoButtons(
      "",
      blackFridayEnterMsg,
      strings('button.cancel'),
      strings('button.accept'),
      () => { },
      () => {
        Routing.route(Routing.blackFriday);
      }
    );
  }

  dispatch(exitOfSopladera());
}

export const clearDataBlackFriday = () => ({
  type: Types.CLEAR_BLACK_FRIDAY,
})

export const enterInBlackFriday = (props) => async (dispatch, getState) => {
  dispatch(setPostalCode())
}

export const setBlackFridayState = ({ prop, value }) => ({
  type: Types.SET_BLACK_FRIDAY_STATE,
  payload: { prop, value }
});

/* PRIVATE METHODO */

const setPostalCode = () => async(dispatch, getState) => {
  const { accessToken, storeCode, postalCode } = getState().UserReducer;

  const { shopSelect } = getState().BlackFridayReducer;
  const {postcode} = shopSelect
  const storeCodeId      = shopSelect.id;
  const storeDescription = shopSelect.description;
  const storeCodeNew     = shopSelect.store_code;
  const pickupShopId     = shopSelect.pickup_shop_id;
  const blackFridayPostcode     = ShopManager.getBlackFridayPostcode(shopSelect);

  await dispatch(setUserExtraInfoState({ prop: "sopladeraRealPostcode", value: postalCode}))

  await dispatch(setUserPostalCodeInfo(
    '',
    storeDescription,
    storeCodeId,
    storeCode,
    storeCodeNew,
    postcode,
    pickupShopId,
    true
  ));

  dispatch(setAppState({ prop: "blackFridayStore", value: true }));
  dispatch(clearDataCart());
  dispatch(clearDataHome());
  dispatch(apiGetGlobalConfig({storeCode: storeCodeNew, changeLoading: false}))

  if (accessToken) {
    dispatch(apiCartModifications(false));
    dispatch(apiPutCustomerExtraInfo({
      accessToken,
      defaultPickupShop: pickupShopId,
      sopladeraRealPostcode: postalCode,
      buyingForPostcode: blackFridayPostcode,
      hideAlert: true
    }));
  }
  Routing.route(Routing.drawer, { type: 'reset' });
}

const setUserPostalCodeInfo = (shopCodeId, storeDescription, storeCodeId, storeCode, storeCodeNew, postalCode, pickupShopId, matched) => async(dispatch, getState) => {
  await dispatch(_setUserDataProps('shopCodeId', shopCodeId));
  await dispatch(_setUserDataProps('storeDescription', storeDescription));
  await dispatch(_setUserDataProps('storeCodeId', storeCodeId));
  await dispatch(_setUserDataProps('oldStoreCode', storeCode));
  await dispatch(_setUserDataProps('storeCode', storeCodeNew));
  await dispatch(_setUserDataProps('postalCode', postalCode));
  await dispatch(_setUserDataProps('matched', matched));
  await dispatch(_setUserExtraInfoDataProps('defaultPickupShop', pickupShopId));
};

const _setUserDataProps = (prop, value) => async(dispatch) =>{
  await dispatch(setUserDataProps({ prop, value}))
};

const _setUserExtraInfoDataProps = (prop, value) => async(dispatch) =>{
  dispatch(setUserExtraInfoState({ prop, value }));
};





