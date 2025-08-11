import Types from '../Types';

// Actions
import {apiGetAddresses} from './AddressesActions';
import {setPostalCodeState} from '../../../postalCode/PostalCodeActions';

// Managers
import DialogManager from '../../../../utils/managers/DialogManager';
import FormValidationManager from '../../../../utils/managers/FormValidationManager';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import Routing from '../../../../Routing';

// Services
import {delCustomerAddress, postCustomerAddress, putCustomerAddress} from '../../../../services/api/API';
import Tags from '../../../../services/api/Tags';


export const apiDelAddress = (props, addressId) => async(dispatch) => {
  dispatch(setLoadingState(true));
  await dispatch(delCustomerAddress(
    props, addressId,
    (tag, response) => {
      if (__DEV__) console.log('apiDelAddress - Error: ', response);
      dispatch({ type: Types.DEL_ADDRESS_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiDelAddress - Success: ', response);
      dispatch({ type: Types.DEL_ADDRESS_SUCCESS });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPostAddress = (props) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formAddress(props);
  if (error !== null) {
    return dispatch({
      type: Types.POST_ADDRESS_FAILED,
      payload: error
    });
  } else {
    dispatch(setNewAddressState({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(postCustomerAddress(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPostAddress - Error: ', response);
      dispatch({ type: Types.POST_ADDRESS_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPostAddress - Success: ', response);
      dispatch({ type: Types.POST_ADDRESS_SUCCESS });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const apiPutAddress = (props) => async(dispatch) => {

  // --- 1. Validate form
  const error = await FormValidationManager.formAddress(props);
  if (error !== null) {
    return dispatch({
      type: Types.PUT_ADDRESS_FAILED,
      payload: error
    });
  } else {
    dispatch(setNewAddressState({ prop: 'error', value: null }));
  }

  // -- 2. Request
  dispatch(setLoadingState(true));
  await dispatch(putCustomerAddress(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPutAddress - Error: ', response);
      dispatch({ type: Types.PUT_ADDRESS_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPutAddress - Success: ', response);
      dispatch({ type: Types.PUT_ADDRESS_SUCCESS });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const clearDataAddress = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_ADDRESS_FORM })
};

export const responseError = (tag, response) => async(dispatch, getState) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.DEL_CUSTOMER_ADDRESS:
    case Tags.POST_CUSTOMER_ADDRESS:
    case Tags.PUT_CUSTOMER_ADDRESS:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response) => async(dispatch, getState) => {
  const props    = getState().UserReducer;
  const { code } = response;

  switch (tag) {
    case Tags.DEL_CUSTOMER_ADDRESS:
      dispatch(apiGetAddresses(props));
      break;

    case Tags.POST_CUSTOMER_ADDRESS:
    case Tags.PUT_CUSTOMER_ADDRESS:
      // Select shop
      if (code !== null && code !== undefined && code === '-2') {
        const { postalCode } = getState().AddressReducer;
        dispatch(setPostalCodeState({ prop: 'postalCode', value: postalCode }));
        Routing.route(Routing.lightBoxShops);
        return;
      }

      dispatch(apiGetAddresses(props));

      if (Routing.currentScene() === Routing.addressRegister){
        Routing.route(Routing.drawer, { type: 'reset' });
        return;
      }

      Routing.pop();
      break;
  }
};

export const setAddressDataItem = (item) => async(dispatch) => {
  dispatch({
    type: Types.SET_ADDRESS_DATA_ITEM,
    payload: item
  })
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_NEW_ADDRESS,
    payload: value
  })
};

export const setNewAddressState = ({ prop, value }) => ({
  type: Types.SET_NEW_ADDRESS_STATE,
  payload: { prop, value }
});


export const getAddressFromArrayInputPicker = (array) => {
  const newArray = [{value: '', label: strings('register.error.noProvinceSelected')}];
  array.map((item) => {
    newArray.push({
      value: item.region_id,
      label: item.region_label
    })
  });
  return newArray;
};
