
import Types, {typeRegister} from '../Types';

// Actions
import {
  setUserAccessToken,
  setUserData
} from '../../../services/user/UserAction';

// Managers
import DialogManager from '../../../utils/managers/DialogManager';
import FormValidationManager from '../../../utils/managers/FormValidationManager';

// Resources
import { strings } from '../../../resources/locales/i18n';
import Routing from '../../../Routing';

// Services
import {postRegister} from '../../../services/api/API';
import Tags from '../../../services/api/Tags';
import {apiPostCustomerPushNotification} from '../../../services/app/AppActions';
import Analytics from '../../../services/analytics/Analytics';
import TagsAnalytics from '../../../services/analytics/TagsAnalytics';
import {apiGetCustomerExtraInfo} from '../../../services/userExtraInfo/UserExtraInfoActions';
import {apiPostLoginResendEmail, setLoginRememberState} from "./LoginActions";



export const apiPostRegister = (props, callbackSuccess) => async (dispatch) => {
  // --- 1. Validate form
  const {dontValidation} = props
  if (!dontValidation){
    const error = await FormValidationManager.formRegister(props);
    if (error !== null) {
      return dispatch({
        type: Types.REGISTER_FAILED,
        payload: error
      });
    }
  }

  // -- 2. Request
  dispatch({ type: Types.REGISTER_START });
  dispatch(setLoadingState(true));

  try {
    await dispatch(postRegister(
      props,
      (tag, response) => {
        if (__DEV__) console.log('apiPostRegister - Error: ', response);
        dispatch({ type: Types.REGISTER_FAILED });
        dispatch(responseError(tag, response));
        dispatch(setLoadingState(false)); // Добавляем сюда
      },
      (tag, response) => {
        if (__DEV__) console.log('apiPostRegister - Success: ', response);
        dispatch({ type: Types.REGISTER_SUCCESS });
        dispatch(setUserData(props));
        if (callbackSuccess) callbackSuccess()
        dispatch(responseSuccess(tag, response, props));
        dispatch(setLoadingState(false)); // Добавляем сюда
      }
    ));
  } catch (error) {
    if (__DEV__) console.log('apiPostRegister - Exception: ', error);
    dispatch({ type: Types.REGISTER_FAILED });
    dispatch(setLoadingState(false));
  }

  // Убираем отсюда
  // dispatch(setLoadingState(false));
};

export const clearDataRegister = () => async(dispatch) => {
  dispatch({ type: Types.CLEAR_DATA_REGISTER })
};

export const getArrayPickerProvince = (array) => {
  const newArray = [{value: '', label: strings('placeholder.province')}];
  array.map((item) => {
    newArray.push({
      value: item.region_id,
      label: item.region_label
    })
  });

  return newArray;
};

export const responseError = (tag, response) => async(dispatch) => {
  const { code, message, status } = response;

  if (status && (status === 401 || status === 500))
    return;

  switch (tag) {
    case Tags.POST_REGISTER:
      let msg = strings('error.server400');
      if (code !== null && code !== undefined && (code === '-1' || code === '-3'  ) && message.length > 0) {
        msg = message;
      }

      if (code !== null && code !== undefined && code === '-2') {
        return Routing.route(Routing.codePin, {"codeId" : response.code_id})
      }

      if (code === '-3'){
        Routing.popTo(Routing.login)
        return DialogManager.singleAlertTwoButtons(
          '',
          msg,
          strings('button.ok'),
          strings('button.send'),
          () => {
          },
          () => {
            dispatch(apiPostLoginResendEmail())
          }
        );

      }

      DialogManager.singleAlert(msg);
      break;
  }
};

export const responseSuccess = (tag, response, props) => async(dispatch) => {
  const { token } = response;
  const {
    closeAfterSuccess, phoneId, tokenPush, typeOfRegister, checkBoxRemember,
    email, phone, name, surname , postalCode, sopladeraPostcode, blackFridayStore, sopladeraRealPostcode, phoneCode
  } = props;



  switch (tag) {
    case Tags.POST_REGISTER:
      dispatch(apiPostCustomerPushNotification(phoneId, tokenPush, token));
      dispatch(setUserAccessToken(token));
      dispatch(apiGetCustomerExtraInfo({...props, accessToken: token}));


      if (checkBoxRemember){
        dispatch(setLoginRememberState({prop: 'usernameRememberLogin', value: email}))
        dispatch(setLoginRememberState({prop: 'codePhoneRememberLogin', value: phoneCode}))
        dispatch(setLoginRememberState({prop: 'phoneRememberLogin', value: phone}))
      }

      switch (typeOfRegister) {
        case typeRegister.ANNIVERSARY2020:
            Analytics.logEvent(TagsAnalytics.AnalyticsEventSignUpAnniversary2020);
          break;

        default:
            Analytics.logEvent(TagsAnalytics.AnalyticsEventSignUp);
      }


      // Close window after Register Success
      if (closeAfterSuccess && closeAfterSuccess === true) {
        Routing.pop();
        Routing.pop();
        return;
      }

      let postalCodeValue = postalCode;

      if (sopladeraPostcode === postalCode){
        postalCodeValue = sopladeraRealPostcode
      }

      if (blackFridayStore && sopladeraRealPostcode !== ''){
        postalCodeValue = sopladeraRealPostcode
      }

      Routing.route(Routing.addressRegister, {
        type: 'replace',
        nameRegister: name,
        surnameRegister: surname,
        phoneRegister: phone,
        postalCodeValueRegister: postalCodeValue
      });

      break;
  }
};

export const setLoadingState = (value) => async(dispatch) => {
  dispatch({
    type: Types.SET_LOADING_REGISTER,
    payload: value
  })
};

export const setRegisterState = ({ prop, value }) => ({
  type: Types.SET_REGISTER_STATE,
  payload: { prop, value }
});
