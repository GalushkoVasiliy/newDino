import Types from './Types';
import {getCustomerSecurity, getSecurityInfo, putCustomerSecurity} from "../../../services/api/API";
import Tags from "../../../services/api/Tags";
import {strings} from "../../../resources/locales/i18n";
import Routing from "../../../Routing";
import DialogManager from "../../../utils/managers/DialogManager";
import {apiPostLoginResendEmail, setLoginRememberState} from "../../login/actions/LoginActions";
import {setCheckoutState} from "../../checkout/CheckoutAction";
import {apiGetCustomerInfo} from "../accessData/AccessDataActions";

export const apiGetSecurityInfo = (props) => async(dispatch) => {

  dispatch(setSecurityState({ prop: 'isLoadingGetSecurityInfo', value: true }));
  await dispatch(getSecurityInfo(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetSecurityInfo - Error: ', response);
      dispatch({ type: Types.GET_SECURITY_INFO_FAIL });

      dispatch(apiResponseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetSecurityInfo - Success: ', response);
      dispatch({
        type: Types.GET_SECURITY_INFO_SUCCESS,
        payload: response
      });
      dispatch(apiResponseSuccess(tag, response))
    }
  ));
  dispatch(setSecurityState({ prop: 'isLoadingGetSecurityInfo', value: false }));
};

export const apiGetCustomerSecurity = (props) => async(dispatch) => {

  dispatch(setSecurityState({ prop: 'isLoadingGetCustomerSecurity', value: true }));
  await dispatch(getCustomerSecurity(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerSecurity - Error: ', response);
      dispatch({ type: Types.GET_CUSTOMER_SECURITY_FAIL });

      dispatch(apiResponseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('apiGetCustomerSecurity - Success: ', response);
      dispatch({
        type: Types.GET_CUSTOMER_SECURITY_SUCCESS,
        payload: response
      });
      dispatch(apiResponseSuccess(tag, response))
    }
  ));
  dispatch(setSecurityState({ prop: 'isLoadingGetCustomerSecurity', value: false }));
};

export const apiPutCustomerSecurity = (props, callbackSuccess) => async(dispatch) => {

  dispatch(setSecurityState({ prop: 'isLoadingPutCustomerSecurity', value: true }));
  await dispatch(putCustomerSecurity(
    props,
    (tag, response) => {
      if (__DEV__) console.log('apiPutCustomerSecurity - Error: ', response);
      dispatch({ type: Types.PUT_CUSTOMER_SECURITY_FAIL });

      dispatch(apiResponseError(tag, response))
    },
    (tag, response) => {
      if (__DEV__) console.log('apiPutCustomerSecurity - Success: ', response);
      dispatch({
        type: Types.PUT_CUSTOMER_SECURITY_SUCCESS,
        payload: response
      });
      if (callbackSuccess) callbackSuccess()
      dispatch(apiResponseSuccess(tag, response))
    }
  ));
  dispatch(setSecurityState({ prop: 'isLoadingPutCustomerSecurity', value: false }));
};

export const apiResponseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    //case Tags.GET_CUSTOMER_SECURITY:
    case Tags.PUT_CUSTOMER_SECURITY:

      let msg = strings('error.server400');
      if (code !== null && code !== undefined && (code === '-1' || code === '-3' ) && message.length > 0) {
        dispatch(setCheckoutState({ prop: 'password', value:'' }));
        msg = message;
      }

      if (code !== null && code !== undefined && code === '-2') {
        return Routing.route(Routing.codePin, {"codeId" : response.code_id})
      }

      if (code === '-3'){
        Routing.route(Routing.lightBoxPassword, {
          callBackSuccess: () => dispatch(apiPutCustomerSecurity()),
          description: strings('myAccount.changePasswordSecurity')
        });
        return;
      }

      DialogManager.singleAlert(msg);
      break;
  }
};

export const apiResponseSuccess = (tag, response) => async(dispatch, getState) => {
  const { code, message } = response;

  switch (tag) {
    case Tags.GET_CUSTOMER_SECURITY:

      break;
    case Tags.PUT_CUSTOMER_SECURITY:
      let msg = strings('orders.reorderSuccess');
      if (code !== null && code !== undefined && code === '0' && message.length > 0) {
        msg = message;
      }

      if (code !== null && code !== undefined && code === '-2') {
        return Routing.route(Routing.codePin, {"codeId" : response.code_id})
      }

      const { password } = getState().CheckoutReducer;
      const { fingerPrintActive, rememberActiveSession } = getState().SecurityReducer;
      const { accessToken, storeCode } = getState().UserReducer;

      if (password && fingerPrintActive ){
        dispatch(setLoginRememberState({prop: 'passwordRememberLogin', value: password}))
      }

      if (!fingerPrintActive){
        dispatch(setLoginRememberState({prop: 'passwordRememberLogin', value: ''}))
      }

      if (rememberActiveSession){
        dispatch(apiGetCustomerInfo(
          {accessToken, storeCode}, (data) => {
            dispatch(setLoginRememberState({prop: 'usernameRememberLogin', value: data.email}));
            dispatch(setLoginRememberState({prop: 'phoneRememberLogin', value: data.phone}));
            dispatch(setLoginRememberState({prop: 'codePhoneRememberLogin', value: data.phone_country}));
          }

        ))
      } else {
        dispatch(setLoginRememberState({prop: 'nameRememberLogin', value: ''}));
        dispatch(setLoginRememberState({prop: 'codePhoneRememberLogin', value: ''}));
        dispatch(setLoginRememberState({prop: 'phoneRememberLogin', value: ''}));
        dispatch(setLoginRememberState({prop: 'usernameRememberLogin', value: ''}));
      }


      DialogManager.singleAlert(msg);
      break;
  }
};

export const clearDataSecurity = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_SECURITY_DATA })
};

export const setSecurityState = ({ prop, value }) => ({
  type: Types.SET_SECURITY_STATE,
  payload: { prop, value }
});
