import Types from './Types';

// Actions
import {apiCartModifications} from '../cartModifications/CartModificationsActions';
import {getShopByOfflineStoreCode} from 'modules/shop/ShopActions';
import {setCurrentShop} from 'modules/shopHome/ShopHomeActions';
import {setUserDataProps, setUserLogout} from '../user/UserAction';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

// Services
import {getCustomerExtraInfo, putCustomerExtraInfo} from '../api/API';
import Tags from '../api/Tags';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {LightBoxRGPD} from '../../modules/lightBox/LightBoxTypes';


export const apiGetCustomerExtraInfo = (props) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getCustomerExtraInfo(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerExtraInfo - Error: ', response);
      dispatch({ type: Types.GET_CUSTOMER_EXTRA_INFO_FAILED });
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerExtraInfo - Success: ', response);
      console.log('=== RGPD DATA FROM SERVER ===');
      console.log('accept_politics:', response.accept_politics);
      console.log('accept_analysis:', response.accept_analysis);
      console.log('accept_location:', response.accept_location);
      console.log('accept_wifi:', response.accept_wifi);
      dispatch({
        type: Types.GET_CUSTOMER_EXTRA_INFO_SUCCESS,
        payload: response
      });
      dispatch(setLoadingState(false));
      dispatch(responseSuccess(tag, response, null, props));
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPutCustomerExtraInfo = (props, callBackSuccess) => async(dispatch) => {

  console.log('=== API PUT CUSTOMER EXTRA INFO START ===');
  console.log('Props received:', props);
  console.log('acceptPolitics in props:', props.acceptPolitics);

  dispatch(setLoadingState(true));
  await dispatch(putCustomerExtraInfo(
    props,
    (tag, response) => {
      console.log('=== API PUT CUSTOMER EXTRA INFO ERROR ===');
      console.log('Error response:', response);
      if (__DEV__) console.log('apiPutCustomerExtraInfo - Error: ', response);
      dispatch({ type: Types.PUT_CUSTOMER_EXTRA_INFO_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      console.log('=== API PUT CUSTOMER EXTRA INFO SUCCESS ===');
      console.log('Success response:', response);
      console.log('acceptPolitics sent:', props.acceptPolitics);
      if (__DEV__) console.log('apiPutCustomerExtraInfo - Success: ', response);
      dispatch({ type: Types.PUT_CUSTOMER_EXTRA_INFO_SUCCESS, payload: props });
      dispatch(responseSuccess(tag, response, callBackSuccess, props));
    }
  ));
  dispatch(setLoadingState(false));
};

export const getArrayPickerReplacementCriteria = (array) => {
  // const newArray = [{value: 0, label: strings('placeholder')}];
  const newArray = [];

  array.map((item) => {
    newArray.push({
      label: item.label,
      value: item.value
    })
  });

  return newArray;
};

export const responseError = (tag, response) => async(dispatch, getState) => {
  const { code, message, status } = response;
  const props = getState().UserReducer;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.PUT_CUSTOMER_EXTRA_INFO:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      dispatch(apiGetCustomerExtraInfo(props));
      break;
  }
};

export const responseSuccess = (tag, response, callBackSuccess, props) => async(dispatch, getState) => {
  const { code, message, buying_for_postcode, store_code } = response;
  const { hideAlert, hiddenAcceptPolitics } = props;
  const { storeCode } = getState().UserReducer;
  const { data } = getState().ShopReducer;

  switch (tag) {
    case Tags.GET_CUSTOMER_EXTRA_INFO:
      if (buying_for_postcode === ''){
        dispatch(setUserDataProps({ prop: 'matched' , value: false }));
      } else {
        dispatch(setUserDataProps({ prop: 'matched' , value: true }));
        dispatch(setUserDataProps({ prop: 'postalCode' , value: buying_for_postcode }));
      }
      if (storeCode !== store_code){
        dispatch(setUserDataProps({ prop: 'oldStoreCode' , value: storeCode }));
        dispatch(setUserDataProps({ prop: 'storeCode' , value: store_code } ));
        dispatch(apiCartModifications(true));
      }

      let currentShop = getShopByOfflineStoreCode(response.x360_store_code, data);
      dispatch(setCurrentShop(currentShop));

      // Показываем RGPD попап после получения данных с сервера
      dispatch(checkShowModalPolitics(hiddenAcceptPolitics));

      break;

    case Tags.PUT_CUSTOMER_EXTRA_INFO:
      let msg = strings('replacementCriteria.dataUpdated');
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        msg = message;
      }

      if (Routing.currentScene() === Routing.checkout || Routing.currentScene() === '_home') {
        return
      }

      if (hideAlert) {
        return
      }

      DialogManager.singleAlertOneButton(
        '',
        msg,
        () => {if (callBackSuccess) dispatch(callBackSuccess)}
      );
      break;
  }
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_EXTRA_INFO,
    payload: value
  })
};

export const checkShowModalPolitics = (hiddenAcceptPolitics) => async(dispatch, getState) => {
  const {acceptPolitics, isLoading} = getState().UserExtraInfoReducer;
  const {accessToken} = getState().UserReducer;

  console.log('=== CHECK SHOW MODAL POLITICS ACTION ===');
  console.log('acceptPolitics:', acceptPolitics);
  console.log('hiddenAcceptPolitics:', hiddenAcceptPolitics);
  console.log('isLoading:', isLoading);
  console.log('accessToken length:', accessToken ? accessToken.length : 0);

  if(!acceptPolitics && !hiddenAcceptPolitics && !isLoading && accessToken && accessToken.length > 0){
    console.log('Showing RGPD modal - conditions met');
    return Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: LightBoxRGPD.ACCEPT_POLITICS,
      callbackCancel: () => {
        Routing.pop();
        Routing.pop();
        dispatch(setUserLogout());
      },
      callbackSuccess: () =>{
        console.log('=== RGPD ACCEPTED CALLBACK ===');
        console.log('Updating local Redux state to acceptPolitics: true');
        // Сначала обновляем локальное состояние Redux
        dispatch(setUserExtraInfoState({ prop: 'acceptPolitics', value: true }));
        // Затем отправляем на сервер
        console.log('Sending acceptPolitics: true to server');
        dispatch(apiPutCustomerExtraInfo({acceptPolitics: true, hideAlert: true}))
      },
    });
  } else {
    console.log('Not showing RGPD modal - conditions not met');
  }
};

export const setUserExtraInfoState = ({ prop, value }) => ({
  type: Types.SET_USER_EXTRA_INFO_STATE,
  payload: {prop, value}
});

export const setUserExtraInfoLocation = () => async (dispatch) => {
  const props = { acceptLocation: true, hideAlert: true };
  await dispatch(setUserExtraInfoState({ prop: 'acceptLocation', value: true }));
  dispatch(apiPutCustomerExtraInfo(props));
};

export const setUserExtraInfoWifi = () => async (dispatch) => {
  const props = { acceptWifi: true, hideAlert: true };
  await dispatch(setUserExtraInfoState({ prop: 'acceptWifi', value: true }));
  dispatch(apiPutCustomerExtraInfo(props));
};
