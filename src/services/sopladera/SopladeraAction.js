import {getSopladeraCheck} from '../api/API';

import {getCartTotalItems} from '../../modules/cart/CartActions';
import {apiGetDeliveryZone, apiPostDeliveryZone} from '../../modules/postalCode/PostalCodeActions';
import {setUserDataProps} from '../user/UserAction';
// Actions
import { apiGetGlobalConfig, setAppState } from '../app/AppActions';
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoState
} from '../userExtraInfo/UserExtraInfoActions';


import {apiCartModifications} from '../cartModifications/CartModificationsActions';
import { clearDataCart } from 'modules/cart/CartActions';


// Resources
import Types from './Types';
import TypesPostalCode from '../../modules/postalCode/Types';
import Tags from '../api/Tags';
import DialogManager from '../../utils/managers/DialogManager';
import {strings} from '../../resources/locales/i18n';
import Routing from '../../Routing';
import FormValidationManager from '../../utils/managers/FormValidationManager';
import { clearDataHome } from '../../modules/home/HomeActions';

export const apiGetSopladeraCheck = (props) => async(dispatch, getState) => {
  const {showAlert} = props
  let postalCode =  props && props.userPostalCode ? props.userPostalCode : getState().UserReducer.postalCode;
  const {isLoadingSopladera} = getState().SopladeraReducer;

  if (isLoadingSopladera){
    return
  }

  if (!postalCode && showAlert){
    Routing.route(Routing.postalCode,
      {
        showLoginButton: false,
        isSopladera: true,
        onSelectDeliveryZoneEnd: () => {
          dispatch(apiGetSopladeraCheck({ showAlert: true }))
          Routing.route(Routing.drawer, {type:'reset'});
        }
      }
    )
  }


  dispatch(setSopladeraState({ prop: "isLoadingSopladera", value: true }))
  await dispatch(getSopladeraCheck(
    postalCode,
    (tag, response) => {
      if (__DEV__) console.log('apiGetSopladera - Error: ', response);
      dispatch({
        type: Types.GET_SOPALDERA_CHECK_FAILED,
      });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetSopladera - Success: ', response);
      dispatch({
        type: Types.GET_SOPALDERA_CHECK_SUCCESS,
        payload: response
      });
      dispatch(responseSuccess(tag, response, props));
    }
  ));
  dispatch(setSopladeraState({ prop: "isLoadingSopladera", value: false }))
};

export const exitOfSopladera = () => async(dispatch, getState) => {

  const { accessToken, storeCode } = getState().UserReducer;
  if(accessToken){
    await  dispatch(apiGetCustomerExtraInfo({ accessToken, storeCode }))
  }

  const { sopladeraRealPostcode } = getState().UserExtraInfoReducer
  const { sopladeraExitMessage, sopladeraPostcode, sopladeraExitPostcode, blackFridayStore, blackFridayExitMsg } = getState().AppReducer


  let postalCodeToExit = sopladeraRealPostcode
  if(sopladeraRealPostcode === sopladeraPostcode || sopladeraRealPostcode === ""){
    postalCodeToExit = sopladeraExitPostcode
  }

  let messageExit = sopladeraExitMessage;

  if (blackFridayStore){
    messageExit = blackFridayExitMsg
  }

  dispatch(changeAlertEnable(true));
  DialogManager.singleAlertTwoButtons(
    "",
    messageExit,
    strings('button.cancel'),
    strings('button.accept'),
    () => dispatch(changeAlertEnable(false)),
    () => {
      dispatch(changeAlertEnable(false))
      dispatch(apiGetDeliveryZone(
        {postalCode: postalCodeToExit},
        (tag, response) => { dispatch(responseError(tag, response)) },
        (tag, response) => { dispatch(responseSuccess(tag, response)) }
      ))
    }
  );
}

export const setSopladeraState = ({ prop, value }) => ({
  type: Types.SET_SOPLADERA_STATE,
  payload: { prop, value }
});

/* PRIVATE METHODO */

const changeAlertEnable = (value) => async(dispatch, getState) => {
  dispatch(setSopladeraState({ prop: "isActiveAlert", value: value }))
}

const enterInSopladera = (props) => async(dispatch, getState) => {
  const { sopladeraPostcode } = getState().AppReducer

  if (props && props.userPostalCode)  {
    await dispatch(_setUserDataProps('postalCode', props.userPostalCode));
  }

  await dispatch(apiGetDeliveryZone(
    {postalCode: sopladeraPostcode},
    (tag, response) => { dispatch(responseError(tag, response)) },
  (tag, response) => { dispatch(responseSuccess(tag, response)) }
    ))
}

const responseSuccess = (tag, response, props) => async(dispatch, getState) => {

  const { sopladeraWrongMessage } = getState().AppReducer
  const { isActiveAlert } = getState().SopladeraReducer
  const { accessToken } = getState().UserReducer;

  switch (tag) {
    case Tags.GET_SOPLADERA_CHECK:
      const { showAlert } = props
      if(response.valid_postcode && showAlert && !isActiveAlert){
        dispatch(showAlertCar(props))
      }

      if(!response.valid_postcode && showAlert && !isActiveAlert){

        if(Routing.currentScene() === Routing.postalCode){
          dispatch(changeAlertEnable(true))
          return DialogManager.singleAlertOneButton(
            "",
            sopladeraWrongMessage,
            () => dispatch(changeAlertEnable(false))
          );
        }

        Routing.route(Routing.postalCode,
          {
            onlySelectDeliveryZoneEnd: true,
            isSopladera: true,
            showLoginButton: false,
            onSelectDeliveryZoneEnd: (userPostalCode) => {

              const error = FormValidationManager.formPostalCode(userPostalCode);
              if (error !== null) {
                return dispatch({
                  type: TypesPostalCode.GET_DELIVERY_ZONE_FAILED,
                  payload: error
                });
              }

              dispatch(apiGetSopladeraCheck({ showAlert: true, userPostalCode: userPostalCode}))
            }
          }
        )

      }
      break;

    case Tags.GET_DELIVERY_ZONE:
      const { matched } = response;
      if (matched) {
        await dispatch(setPostalCode(response));
        if (accessToken) {
          dispatch(clearDataCart());
          dispatch(clearDataHome());
          dispatch(setAppState({ prop: "blackFridayStore", value: false }));
          dispatch(apiGetGlobalConfig({...props, changeLoading: false}))
          dispatch(apiCartModifications(false))
        } else {
          dispatch(apiGetGlobalConfig({...props, changeLoading: false}))
        }
        return Routing.route(Routing.drawer, { type: 'reset' }); //RESET APP and call
      } else {
        Routing.route(Routing.postalCode,
          {
            showLoginButton: false,
            onSelectDeliveryZoneEnd: () => {
              Routing.route(Routing.drawer, { type: 'reset' }) //RESET APP and call
            }
          }
        )
      }
      break;
  }
}

const responseError = (tag, response) => {
  switch (tag) {
    case Tags.GET_DELIVERY_ZONE:
      DialogManager.singleAlert(strings('error.server400'));
      break;
  }
};

const showAlertCar = (props) => async(dispatch, getState) => {
  const { sopladeraCartMessage } = getState().AppReducer
  const { cart } = getState().CartReducer

  dispatch(changeAlertEnable(true))

  DialogManager.singleAlertTwoButtons(
    "",
    sopladeraCartMessage,
    strings('button.cancel'),
    strings('button.accept'),
    () => dispatch(changeAlertEnable(false)),
    () => {
      dispatch(changeAlertEnable(false))
      dispatch(enterInSopladera(props))
    }
  );
}


const setPostalCode = (response) => async(dispatch, getState) => {
  const { deliveryZones, matched } = getState().PostalCodeReducer;
  const { sopladeraPostcode } = getState().AppReducer
  const { accessToken, storeCode, postalCode } = getState().UserReducer;


  const {postcode} = response.delivery_zones[0]

  const storeCodeId      = deliveryZones[0].id;
  const storeDescription = deliveryZones[0].description;
  const storeCodeNew     = deliveryZones[0].store_code;
  const pickupShopId     = deliveryZones[0].pickup_shop_id;


  if (sopladeraPostcode === postcode) {
    await dispatch(setUserExtraInfoState({ prop: "sopladeraRealPostcode", value: postalCode}))
  }else {
    await dispatch(setUserExtraInfoState({ prop: "sopladeraRealPostcode", value: ""}))
  }

  await dispatch(setUserPostalCodeInfo(
    '',
    storeDescription,
    storeCodeId,
    storeCode,
    storeCodeNew,
    postcode,
    pickupShopId,
    matched
  ));

  if (accessToken) {
    dispatch(apiPostDeliveryZone());

    if (sopladeraPostcode === postcode) {
      dispatch(apiPutCustomerExtraInfo({
        accessToken,
        sopladeraRealPostcode: postalCode,
        hideAlert: true
      }));
    } else {
      dispatch(apiPutCustomerExtraInfo({
        accessToken,
        sopladeraRealPostcode: "-",
        hideAlert: true
      }));
    }
  }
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
