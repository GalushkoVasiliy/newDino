import Types from './Types';

// Actions
import {setProductInfo} from 'modules/product/ProductActions';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import {strings} from 'resources/locales/i18n';
import Routing from 'Routing';

//Services
import {getScan} from 'services/api/API';
import Tags from 'services/api/Tags';


export const apiGetScan = (props, ean) => async(dispatch) => {

  dispatch(setLoadingState(true));
  await dispatch(getScan(
    props, ean,
    (tag, response) => {
      if (__DEV__) console.log('apiGetScan - Error: ', response);
      dispatch({ type: Types.GET_SCAN_FAILED });
      dispatch(responseError(tag, response));
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetScan - Success: ', response);
      dispatch({
        type: Types.GET_SCAN_SUCCESS,
        payload: response
      });
      dispatch(responseSuccess(tag, response));
    }
  ));
  dispatch(setLoadingState(false));
};

export const responseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.GET_SCAN:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && code === '-1' && message.length > 0) {
        msg = message;
      }
      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response) => async(dispatch) => {
  const { code, message } = response;

  switch (tag) {
    case Tags.GET_SCAN:
      dispatch(setProductInfo(response));
      Routing.route(Routing.productDetail);
      break;
  }
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_SCAN,
    payload: value
  })
};
