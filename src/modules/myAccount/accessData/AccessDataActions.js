import Types from './Types';

// Resources
import { strings } from '../../../resources/locales/i18n';

// Services
import {
  getCustomerInfo,
  putCustomerInfo,
  putCustomerNewPassword,
} from '../../../services/api/API';
import Tags from '../../../services/api/Tags';

// Utils
import DialogManager from '../../../utils/managers/DialogManager';
import FormValidationManager from '../../../utils/managers/FormValidationManager';
import Routing from '../../../Routing';
import { setLoginRememberState } from '../../login/actions/LoginActions';
import { setUserLogout } from '../../../services/user/UserAction';
import { formCustomerPasswordManager } from './utils';
import { RecoveryPlatformType } from '../../../utils/managers';

export const apiGetCustomerInfo =
  (props, callbackSuccess) => async (dispatch, getState) => {
    dispatch(setLoadingState(true));
    await dispatch(
      getCustomerInfo(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetCustomerInfo - Error: ', response);
          }
          dispatch({ type: Types.GET_CUSTOMER_INFO_FAILED });
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiGetCustomerInfo - Success: ', response);
          }
          dispatch({
            type: Types.GET_CUSTOMER_INFO_SUCCESS,
            payload: response,
          });

          const { phoneRememberLogin, usernameRememberLogin } =
            getState().LoginRememberReducer;

          if (
            response?.firstname &&
            (phoneRememberLogin || usernameRememberLogin)
          ) {
            dispatch(
              setLoginRememberState({
                prop: 'nameRememberLogin',
                value: response.firstname,
              }),
            );
          }

          if (callbackSuccess) {
            callbackSuccess(response);
          }
        },
      ),
    );
    dispatch(setLoadingState(false));
  };

export const apiPutCustomerInfo =
  (props, callbackSuccess) => async dispatch => {
    // --- 1. Validate form
    const { dontValidation } = props;

    if (!dontValidation) {
      const error = await FormValidationManager.formCustomerInfo(props);
      if (error !== null) {
        return dispatch({
          type: Types.PUT_CUSTOMER_INFO_FAILED,
          payload: error,
        });
      } else {
        dispatch(setAccessDataState({ prop: 'error', value: null }));
      }
    }

    // -- 2. Request
    dispatch(setLoadingState(true));
    await dispatch(
      putCustomerInfo(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCustomerInfo - Error: ', response);
          }
          dispatch({ type: Types.PUT_CUSTOMER_INFO_FAILED });
          dispatch(responseError(tag, response));
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCustomerInfo - Success: ', response);
          }
          dispatch({ type: Types.PUT_CUSTOMER_INFO_SUCCESS });
          dispatch(apiGetCustomerInfo(props));
          dispatch(responseSuccess(tag, response));

          if (callbackSuccess) {
            callbackSuccess();
          }
        },
      ),
    );
    dispatch(setLoadingState(false));
  };

export const apiPutCustomerNewPassword =
  (props, callbackSuccess) => async dispatch => {
    // --- 1. Validate form
    const { dontValidation } = props;

    dispatch(setAccessDataState({ prop: 'errorPassword', value: null }));

    if (!dontValidation) {
      const error = formCustomerPasswordManager(props);
      if (error?.length) {
        dispatch({
          type: Types.PUT_CUSTOMER_PASSWORD_FAILED,
          payload: error,
        });
        return;
      }
    }

    // -- 2. Request
    dispatch(setLoadingNewPassword(true));
    await dispatch(
      putCustomerNewPassword(
        props,
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCustomerNewPassword - Error: ', response);
          }
          dispatch({
            type: Types.PUT_CUSTOMER_PASSWORD_FAILED,
          });
          dispatch(
            responseError(tag, response, {
              recoveryPlatform: props?.recoveryPlatform,
              isPasswordRequest: true,
            }),
          );
        },
        (tag, response) => {
          if (__DEV__) {
            console.log('apiPutCustomerNewPassword - Success: ', response);
          }
          dispatch({ type: Types.PUT_CUSTOMER_PASSWORD_SUCCESS });
          dispatch(responseSuccess(tag, response));

          if (callbackSuccess) {
            callbackSuccess();
          }
        },
      ),
    );
    dispatch(setLoadingNewPassword(false));
  };

export const clearAccessData = () => async dispatch => {
  dispatch({ type: Types.CLEAR_ACCESS_DATA });
};

export const responseError =
  (
    tag,
    response,
    pinCodeParams = {
      recoveryPlatform: RecoveryPlatformType.SMS,
      isPasswordRequest: false,
    },
  ) =>
  async dispatch => {
    const { code, message, status } = response;

    if (status && (status === 401 || status === 500)) {
      return;
    }

    switch (tag) {
      case Tags.PUT_CUSTOMER_INFO:
      case Tags.PUT_CUSTOMER_PASSWORD:
        let msg = strings('error.server400');
        if (
          code !== null &&
          code !== undefined &&
          code === '-1' &&
          message.length > 0
        ) {
          msg = message;
        }

        if (code !== null && code !== undefined && code === '-2') {
          return Routing.route(Routing.codePin, {
            codeId: response.code_id,
            recoveryPlatform: pinCodeParams.recoveryPlatform,
            isPasswordRequest: pinCodeParams.isPasswordRequest,
          });
        }

        DialogManager.singleAlert(msg);
        break;
    }
  };

export const responseSuccess = (tag, response) => async dispatch => {
  const { code, message } = response;

  switch (tag) {
    case Tags.PUT_CUSTOMER_INFO:
    case Tags.PUT_CUSTOMER_PASSWORD:
      let msg = strings('accessData.dataUpdated');
      if (
        code !== null &&
        code !== undefined &&
        (code === '0' || code === '401') &&
        message.length > 0
      ) {
        msg = message;
      }

      DialogManager.singleAlert(msg);

      if (code === '401') {
        dispatch(setUserLogout());
      }
      break;
  }
};

export const setAccessDataState = ({ prop, value }) => ({
  type: Types.SET_ACCESS_DATA_STATE,
  payload: { prop, value },
});

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_ACCESS_DATA,
    payload: value,
  });
};

export const setLoadingNewPassword = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_PASSWORD_REQUEST,
    payload: value,
  });
};
