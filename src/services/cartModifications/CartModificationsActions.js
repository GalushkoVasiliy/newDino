// Actions
import {apiGetGlobalConfig} from '../../services/app/AppActions';

// Services
import {getCartModifications} from '../api/API';

// Utils
import DialogManager from '../../utils/managers/DialogManager';


export const apiCartModifications = (reloadGlobalConfig) => async(dispatch, getState) => {
  const props = getState().UserReducer;

  //dispatch(setLoadingState(true));
  await dispatch(getCartModifications(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCartModifications - Error: ', response);
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCartModifications - Success: ', response);
      dispatch(responseSuccess(tag, response, reloadGlobalConfig));
    }
  ));
  //dispatch(setLoadingState(false));
};

export const responseError = (tag, response) => async(dispatch, getState) => {
  const {  } = response;

  if (status && (status === 401 || status === 500))
    return;

};

export const responseSuccess = (tag, response, reloadGlobalConfig) => async(dispatch, getState) => {
  const { code, message } = response;

  // Reload GlobalConfig after change of DeliveryZone
  if (reloadGlobalConfig) {
    const props = getState().UserReducer;
    dispatch(apiGetGlobalConfig({...props, changeLoading: false}))
  }

  if (code === "-6"){
    return DialogManager.singleAlert(message);
  }
};
