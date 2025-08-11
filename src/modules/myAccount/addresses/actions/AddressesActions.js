import Types from '../Types';

// Managers
import DialogManager from '../../../../utils/managers/DialogManager';

// Services
import {getCustomerAddresses} from '../../../../services/api/API';
import Tags from '../../../../services/api/Tags';

// Resources
import {strings} from '../../../../resources/locales/i18n';


export const apiGetAddresses = (props, callBackSuccess) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getCustomerAddresses(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetAddresses - Error: ', response);
      dispatch({ type: Types.GET_ADDRESSES_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetAddresses - Success: ', response);
      dispatch(responseSuccess(tag, response, callBackSuccess));
    }
  ));
  dispatch(setLoadingState(false));
};

export const responseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.GET_CUSTOMER_ADDRESSES:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response, callBackSuccess) => async(dispatch) => {

  switch (tag) {
    case Tags.GET_CUSTOMER_ADDRESSES:
      dispatch({
        type: Types.GET_ADDRESSES_SUCCESS,
        payload: response
      });
      if (callBackSuccess) dispatch(callBackSuccess);
      break;
  }
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_ADDRESSES,
    payload: value
  })
};
